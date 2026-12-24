/**
 * Kismet Global Foundation — Cloudflare Worker Entrypoint
 * -------------------------------------------------------
 * Runs on Cloudflare Workers alongside Workers Static Assets (./out).
 * - Serves POST /api/contact via Resend (using encrypted RESEND_API_KEY secret)
 * - Serves GET  /api/health  for runtime & binding checks
 * - Serves GET  /media/*     directly from the bound Cloudflare R2 bucket (`kgf`)
 * - Falls back to Workers Static Assets (`env.ASSETS`) for all pages & files
 *   (with canonical 301 redirects & security/cache headers handled via _redirects/_headers)
 */

const SECURITY_HEADERS = {
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
};

const MAX_BODY_BYTES = 16 * 1024; // 16 KB cap for form submissions

function jsonResponse(payload, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...SECURITY_HEADERS,
      ...extraHeaders,
    },
  });
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isValidEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function sanitizeHeaderText(text, maxLen = 140) {
  return String(text ?? '')
    .replace(/[\r\n]+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function splitFullName(fullName) {
  const cleaned = sanitizeHeaderText(fullName, 120).replace(/\s+/g, ' ');
  if (!cleaned) return { firstName: '', lastName: '' };
  const parts = cleaned.split(' ');
  return {
    firstName: parts[0].slice(0, 80),
    lastName: parts.slice(1).join(' ').slice(0, 80),
  };
}

async function fetchResendWithRetry(url, init) {
  const firstRes = await fetch(url, init);
  if (firstRes.status !== 429) {
    return firstRes;
  }

  const retryAfterHeader = Number(firstRes.headers.get('retry-after') || '0');
  const delayMs =
    Number.isFinite(retryAfterHeader) && retryAfterHeader > 0
      ? Math.min(Math.round(retryAfterHeader * 1000), 1500)
      : 1050;
  try {
    await firstRes.body?.cancel();
  } catch {
    // Ignore stream cancellation errors before retry
  }
  await new Promise((resolve) => setTimeout(resolve, delayMs));
  return fetch(url, init);
}

async function syncContactToResendSegment(env, { email, fullName }) {
  if (!isValidEmail(email)) {
    return { synced: false, reason: 'invalid_email' };
  }

  const normalizedEmail = email.trim().toLowerCase();
  const { firstName, lastName } = splitFullName(fullName);
  const segmentId =
    typeof env.RESEND_SEGMENT_ID === 'string' ? env.RESEND_SEGMENT_ID.trim() : '';

  const payload = {
    email: normalizedEmail,
    ...(firstName ? { first_name: firstName } : {}),
    ...(lastName ? { last_name: lastName } : {}),
    unsubscribed: false,
    ...(segmentId ? { segments: [{ id: segmentId }] } : {}),
  };

  try {
    const createRes = await fetchResendWithRetry('https://api.resend.com/contacts', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (createRes.ok) {
      const data = await createRes.json().catch(() => ({}));
      console.log(
        JSON.stringify({
          event: 'resend_contact_synced',
          contactId: data?.id || null,
          segmentConfigured: Boolean(segmentId),
        })
      );
      return { synced: true, id: data?.id || null };
    }

    const errText = await createRes.text().catch(() => '');

    if (createRes.status === 401 || createRes.status === 403) {
      console.warn(
        JSON.stringify({
          event: 'resend_contact_requires_full_access_key',
          status: createRes.status,
          detail: errText.slice(0, 240),
        })
      );
      return { synced: false, reason: 'restricted_api_key' };
    }

    // Contact may already exist -> update opt-in & attach to the newsletter segment
    if (createRes.status === 409 || createRes.status === 422) {
      const encodedEmail = encodeURIComponent(normalizedEmail);
      const patchRes = await fetchResendWithRetry(
        `https://api.resend.com/contacts/${encodedEmail}`,
        {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${env.RESEND_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            ...(firstName ? { first_name: firstName } : {}),
            ...(lastName ? { last_name: lastName } : {}),
            unsubscribed: false,
          }),
        }
      );
      await patchRes.text().catch(() => '');

      let segmentOk = false;
      if (segmentId) {
        const segRes = await fetchResendWithRetry(
          `https://api.resend.com/contacts/${encodedEmail}/segments/${encodeURIComponent(segmentId)}`,
          {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${env.RESEND_API_KEY}`,
              'Content-Type': 'application/json',
            },
          }
        );
        segmentOk = segRes.ok;
        await segRes.text().catch(() => '');
      }

      console.log(
        JSON.stringify({
          event: 'resend_contact_updated_existing',
          patchOk: patchRes.ok,
          segmentOk,
          segmentConfigured: Boolean(segmentId),
        })
      );
      return { synced: patchRes.ok || segmentOk, reason: 'updated_existing' };
    }

    console.error(
      JSON.stringify({
        event: 'resend_contact_sync_failed',
        status: createRes.status,
        detail: errText.slice(0, 300),
      })
    );
    return { synced: false, reason: 'api_error' };
  } catch (err) {
    console.error(
      JSON.stringify({
        event: 'resend_contact_network_error',
        error: err instanceof Error ? err.message : String(err),
      })
    );
    return { synced: false, reason: 'network_error' };
  }
}

async function sendSubscriberWelcomeEmail(
  env,
  { email, fullName, interest, fromEmail, toEmail, siteUrl }
) {
  if (!isValidEmail(email)) {
    return { sent: false };
  }

  const normalizedEmail = email.trim();
  const { firstName } = splitFullName(fullName);
  const greeting = firstName ? `Hi ${firstName},` : 'Hello,';
  const focusLine = interest
    ? `You let us know you're especially interested in: ${interest}.`
    : 'You are now on our list for clear, practical foundation updates.';

  const textBody = [
    greeting,
    '',
    'Thank you for joining Kismet Global Foundation Updates.',
    '',
    focusLine,
    '',
    'We only write when something practical goes live — scholarships, small-business backing, training cohorts, and free open playbooks built in Lagos and beyond.',
    '',
    `Explore our programs: ${siteUrl}/programs`,
    `Read our story & governance: ${siteUrl}/about`,
    '',
    'If you have a question or want to collaborate, simply reply directly to this email and our team will read it.',
    '',
    'Warmly,',
    'Kismet Global Foundation',
    'Empowering lives, transforming communities. · Fortune, made fair.',
    siteUrl,
  ].join('\n');

  const htmlBody = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#F6F2EA;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#18244B;">
    <div style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #DDD6C7;border-radius:16px;overflow:hidden;">
      <div style="background:#18244B;padding:24px 28px;border-bottom:4px solid #D8A63B;">
        <p style="margin:0;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#D8A63B;font-weight:700;">Kismet Global Foundation</p>
        <h1 style="margin:8px 0 0;font-size:22px;color:#F6F2EA;font-weight:700;line-height:1.3;">You're on the list.</h1>
      </div>
      <div style="padding:26px 28px;font-size:15px;line-height:1.65;color:#333E5B;">
        <p style="margin:0 0 14px;color:#18244B;font-weight:600;">${escapeHtml(greeting)}</p>
        <p style="margin:0 0 14px;">Thank you for joining <strong>Kismet Global Foundation Updates</strong>.</p>
        <p style="margin:0 0 14px;">${escapeHtml(focusLine)}</p>
        <p style="margin:0 0 20px;">We respect your inbox. We only write when something practical opens — scholarships, small-business backing, training cohorts, and free public playbooks.</p>
        <div style="margin:22px 0;">
          <a href="${escapeHtml(siteUrl)}/programs" style="display:inline-block;background:#18244B;color:#F6F2EA;text-decoration:none;font-weight:700;font-size:14px;padding:12px 22px;border-radius:999px;">Explore Our Programs</a>
          <a href="${escapeHtml(siteUrl)}/about" style="display:inline-block;margin-left:10px;color:#1F6E66;text-decoration:underline;font-weight:600;font-size:14px;padding:10px 6px;">Our Story &amp; Governance</a>
        </div>
        <p style="margin:20px 0 0;font-size:13px;color:#46516F;">Have a question or an idea? Simply reply to this email — it comes straight to our team.</p>
      </div>
      <div style="padding:16px 28px;background:#FAF7F1;border-top:1px solid #E8E1D3;font-size:12px;color:#626C86;">
        Kismet Global Foundation · Empowering lives, transforming communities · Fortune, made fair. · <a href="${escapeHtml(siteUrl)}" style="color:#1F6E66;text-decoration:none;">kismetglobalfoundation.org</a>
      </div>
    </div>
  </body>
</html>`;

  try {
    const welcomeRes = await fetchResendWithRetry('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [normalizedEmail],
        reply_to: toEmail,
        subject: 'Welcome to Kismet Global Foundation Updates',
        text: textBody,
        html: htmlBody,
      }),
    });

    if (!welcomeRes.ok) {
      const errText = await welcomeRes.text().catch(() => '');
      console.warn(
        JSON.stringify({
          event: 'resend_welcome_failed',
          status: welcomeRes.status,
          detail: errText.slice(0, 240),
        })
      );
      return { sent: false };
    }

    const data = await welcomeRes.json().catch(() => ({}));
    console.log(
      JSON.stringify({
        event: 'resend_welcome_sent',
        id: data?.id || null,
      })
    );
    return { sent: true, id: data?.id || null };
  } catch (err) {
    console.warn(
      JSON.stringify({
        event: 'resend_welcome_network_error',
        error: err instanceof Error ? err.message : String(err),
      })
    );
    return { sent: false };
  }
}

async function handleContactPost(request, env) {
  const contentLength = Number(request.headers.get('content-length') || '0');
  if (contentLength > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, error: 'Payload too large.' }, 413);
  }

  let rawBody = '';
  try {
    rawBody = await request.text();
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid request body.' }, 400);
  }

  if (rawBody.length > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, error: 'Payload too large.' }, 413);
  }

  let data;
  try {
    data = JSON.parse(rawBody);
  } catch {
    return jsonResponse({ ok: false, error: 'Malformed JSON payload.' }, 400);
  }

  if (!data || typeof data !== 'object') {
    return jsonResponse({ ok: false, error: 'Invalid submission payload.' }, 400);
  }

  // Honeypot anti-spam trap: silently succeed for bots without calling Resend
  if (typeof data._website === 'string' && data._website.trim().length > 0) {
    console.log(JSON.stringify({ event: 'contact_honeypot_blocked' }));
    return jsonResponse({ ok: true, id: 'accepted' }, 200);
  }

  const subjectPrefix = sanitizeHeaderText(data.subjectPrefix || 'Website Inquiry', 120);
  const pagePath = sanitizeHeaderText(data.pagePath || '/', 120);
  const extraLines = Array.isArray(data.extraSummaryLines)
    ? data.extraSummaryLines.slice(0, 12).map((line) => String(line ?? '').trim()).filter(Boolean)
    : [];
  const entries = Array.isArray(data.entries)
    ? data.entries
        .slice(0, 20)
        .map((item) => ({
          label: sanitizeHeaderText(item?.label || '', 80),
          value: String(item?.value ?? '').trim().slice(0, 3000),
        }))
        .filter((item) => item.label && item.value)
    : [];

  if (entries.length === 0) {
    return jsonResponse({ ok: false, error: 'Please complete the form before submitting.' }, 400);
  }

  const replyToCandidate = typeof data.replyTo === 'string' ? data.replyTo.trim() : '';
  const replyTo = isValidEmail(replyToCandidate) ? replyToCandidate : undefined;

  if (!env.RESEND_API_KEY) {
    console.error(JSON.stringify({ event: 'contact_missing_resend_secret' }));
    return jsonResponse(
      { ok: false, fallbackRequired: true, reason: 'email_service_not_configured' },
      503
    );
  }

  const fromEmail =
    env.RESEND_FROM_EMAIL || 'Kismet Global Foundation <hello@kismetglobalfoundation.org>';
  const toEmail = env.CONTACT_TO_EMAIL || 'hello@kismetglobalfoundation.org';
  const siteUrl = env.SITE_URL || 'https://kismetglobalfoundation.org';

  const textLines = [
    `${subjectPrefix} — Kismet Global Foundation`,
    `Submitted from: ${siteUrl}${pagePath}`,
    '',
    ...extraLines,
    ...(extraLines.length > 0 ? [''] : []),
    ...entries.map((entry) => `${entry.label}: ${entry.value}`),
  ];

  const rowsHtml = [
    ...extraLines.map(
      (line) =>
        `<tr><td colspan="2" style="padding:8px 12px;background:#F6F2EA;border-bottom:1px solid #DDD6C7;font-size:13px;color:#18244B;"><strong>${escapeHtml(line)}</strong></td></tr>`
    ),
    ...entries.map(
      (entry) =>
        `<tr><td style="padding:10px 12px;border-bottom:1px solid #E8E1D3;font-size:13px;font-weight:700;color:#18244B;width:36%;vertical-align:top;">${escapeHtml(entry.label)}</td><td style="padding:10px 12px;border-bottom:1px solid #E8E1D3;font-size:14px;color:#333E5B;white-space:pre-wrap;">${escapeHtml(entry.value)}</td></tr>`
    ),
  ].join('');

  const htmlBody = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#F6F2EA;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#18244B;">
    <div style="max-width:620px;margin:0 auto;background:#FFFFFF;border:1px solid #DDD6C7;border-radius:16px;overflow:hidden;">
      <div style="background:#18244B;padding:22px 26px;border-bottom:4px solid #D8A63B;">
        <p style="margin:0;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#D8A63B;font-weight:700;">Kismet Global Foundation</p>
        <h1 style="margin:6px 0 0;font-size:20px;color:#F6F2EA;font-weight:700;">${escapeHtml(subjectPrefix)}</h1>
      </div>
      <div style="padding:20px 26px;">
        <p style="margin:0 0 14px;font-size:12px;color:#46516F;">Submitted via <a href="${escapeHtml(siteUrl + pagePath)}" style="color:#1F6E66;">${escapeHtml(siteUrl + pagePath)}</a></p>
        <table style="width:100%;border-collapse:collapse;border:1px solid #E8E1D3;border-radius:8px;">
          ${rowsHtml}
        </table>
      </div>
      <div style="padding:14px 26px;background:#FAF7F1;border-top:1px solid #E8E1D3;font-size:11px;color:#626C86;">
        Dispatched via Cloudflare Workers + Resend · Empowering lives, transforming communities · Fortune, made fair.
      </div>
    </div>
  </body>
</html>`;

  const resendPayload = {
    from: fromEmail,
    to: [toEmail],
    subject: `[Kismet] ${subjectPrefix}`,
    text: textLines.join('\n'),
    html: htmlBody,
    ...(replyTo ? { reply_to: replyTo } : {}),
  };

  try {
    const resendRes = await fetchResendWithRetry('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(resendPayload),
    });

    if (!resendRes.ok) {
      const errText = await resendRes.text();
      console.error(
        JSON.stringify({
          event: 'resend_dispatch_failed',
          status: resendRes.status,
          subjectPrefix,
          detail: errText.slice(0, 400),
        })
      );
      return jsonResponse(
        {
          ok: false,
          fallbackRequired: true,
          reason: 'resend_rejected',
        },
        502
      );
    }

    const result = await resendRes.json();
    console.log(
      JSON.stringify({
        event: 'resend_dispatch_ok',
        id: result?.id || null,
        subjectPrefix,
        pagePath,
      })
    );

    const wantsNewsletter = data.subscribeNewsletter === true;
    const subscriberEmail =
      data.subscriber && isValidEmail(data.subscriber.email)
        ? data.subscriber.email.trim()
        : replyTo;

    if (wantsNewsletter && subscriberEmail) {
      const subscriberName = sanitizeHeaderText(data.subscriber?.fullName || '', 120);
      const subscriberInterest = sanitizeHeaderText(data.subscriber?.interest || '', 160);

      const syncResult = await syncContactToResendSegment(env, {
        email: subscriberEmail,
        fullName: subscriberName,
      });

      const welcomeResult = await sendSubscriberWelcomeEmail(env, {
        email: subscriberEmail,
        fullName: subscriberName,
        interest: subscriberInterest,
        fromEmail,
        toEmail,
        siteUrl,
      });

      return jsonResponse(
        {
          ok: true,
          id: result?.id || null,
          subscribedToAudience: syncResult.synced,
          welcomeSent: welcomeResult.sent,
        },
        200
      );
    }

    return jsonResponse({ ok: true, id: result?.id || null }, 200);
  } catch (err) {
    console.error(
      JSON.stringify({
        event: 'resend_network_error',
        error: err instanceof Error ? err.message : String(err),
      })
    );
    return jsonResponse(
      { ok: false, fallbackRequired: true, reason: 'network_error' },
      502
    );
  }
}

async function handleMediaRequest(request, env, url) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response('Method Not Allowed', { status: 405, headers: SECURITY_HEADERS });
  }

  if (!env.KGF_MEDIA) {
    return new Response('Media storage not configured', { status: 503, headers: SECURITY_HEADERS });
  }

  let key;
  try {
    key = decodeURIComponent(url.pathname.replace(/^\/media\//, '')).replace(/^\/+/, '');
  } catch {
    return new Response('Bad Request', { status: 400, headers: SECURITY_HEADERS });
  }

  if (!key || key.includes('..') || key.includes('\\')) {
    return new Response('Bad Request', { status: 400, headers: SECURITY_HEADERS });
  }

  const object =
    request.method === 'HEAD'
      ? await env.KGF_MEDIA.head(key)
      : await env.KGF_MEDIA.get(key);

  if (!object) {
    return new Response('Not Found', { status: 404, headers: SECURITY_HEADERS });
  }

  const headers = new Headers();
  object.writeHttpMetadata(headers);
  headers.set('ETag', object.httpEtag);
  headers.set('Cache-Control', 'public, max-age=31536000, immutable');
  headers.set('Access-Control-Allow-Origin', '*');
  headers.set('X-Content-Type-Options', 'nosniff');

  return new Response(request.method === 'HEAD' ? null : object.body, {
    status: 200,
    headers,
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/health') {
      return jsonResponse({
        ok: true,
        service: 'kismet-global-foundation',
        runtime: 'cloudflare-workers',
        r2Bound: Boolean(env.KGF_MEDIA),
        resendConfigured: Boolean(env.RESEND_API_KEY),
        newsletterSegmentConfigured: Boolean(
          env.RESEND_SEGMENT_ID && String(env.RESEND_SEGMENT_ID).trim().length > 0
        ),
      });
    }

    if (url.pathname === '/api/contact') {
      if (request.method === 'OPTIONS') {
        return new Response(null, {
          status: 204,
          headers: {
            'Access-Control-Allow-Methods': 'POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
            ...SECURITY_HEADERS,
          },
        });
      }
      if (request.method !== 'POST') {
        return jsonResponse({ ok: false, error: 'Method Not Allowed' }, 405);
      }
      return handleContactPost(request, env);
    }

    if (url.pathname.startsWith('/media/')) {
      return handleMediaRequest(request, env, url);
    }

    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response('Not Found', { status: 404, headers: SECURITY_HEADERS });
  },
};
