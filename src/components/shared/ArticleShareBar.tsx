'use client';

import { useState } from 'react';
import { Check, Copy, Share2 } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site-config';

interface ArticleShareBarProps {
  title: string;
  path: string;
}

export function ArticleShareBar({ title, path }: ArticleShareBarProps) {
  const [copied, setCopied] = useState(false);

  const canonicalUrl = `${SITE_CONFIG.siteUrl.replace(/\/$/, '')}${path}`;
  const encodedUrl = encodeURIComponent(canonicalUrl);
  const encodedText = encodeURIComponent(`${title} — Kismet Global Foundation`);

  const handleCopy = async () => {
    try {
      const targetUrl =
        typeof window !== 'undefined' && window.location.protocol.startsWith('http')
          ? window.location.href
          : canonicalUrl;
      await navigator.clipboard.writeText(targetUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <span className="inline-flex items-center gap-1.5 font-data text-[11px] font-semibold uppercase tracking-[0.14em] text-[#46516F] mr-1">
        <Share2 className="h-3.5 w-3.5 text-[#1F6E66]" aria-hidden="true" />
        <span>Share</span>
      </span>

      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#DDD6C7] bg-[#FFFFFF] px-3.5 py-1.5 font-ui text-xs font-bold text-[#18244B] hover:border-[#1F6E66] hover:text-[#1F6E66] transition-colors cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-[#1F6E66]" aria-hidden="true" />
            <span>Link Copied</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Copy Link</span>
          </>
        )}
      </button>

      <a
        href={`https://wa.me/?text=${encodedText}%20${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[38px] items-center rounded-full border border-[#DDD6C7] bg-[#FFFFFF] px-3.5 py-1.5 font-ui text-xs font-bold text-[#18244B] hover:border-[#1F6E66] hover:text-[#1F6E66] transition-colors"
      >
        WhatsApp
      </a>

      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[38px] items-center rounded-full border border-[#DDD6C7] bg-[#FFFFFF] px-3.5 py-1.5 font-ui text-xs font-bold text-[#18244B] hover:border-[#1F6E66] hover:text-[#1F6E66] transition-colors"
      >
        LinkedIn
      </a>

      <a
        href={`https://x.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[38px] items-center rounded-full border border-[#DDD6C7] bg-[#FFFFFF] px-3.5 py-1.5 font-ui text-xs font-bold text-[#18244B] hover:border-[#1F6E66] hover:text-[#1F6E66] transition-colors"
      >
        X
      </a>
    </div>
  );
}
