'use client';

import { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { FileText, Search, ArrowUpRight, Clock } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { AUDIT_VAULT_DOCUMENTS, type AuditVaultItem } from '@/data/governance';

const CATEGORIES: Array<'All' | AuditVaultItem['category']> = [
  'All',
  'Governance',
  'Privacy & Legal',
  'Safeguarding',
  'Financial',
];

export function ComplianceVault() {
  const [category, setCategory] = useState<'All' | AuditVaultItem['category']>('All');
  const [query, setQuery] = useState('');
  const listRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return AUDIT_VAULT_DOCUMENTS.filter((doc) => {
      const catMatch = category === 'All' || doc.category === category;
      const textMatch =
        !q ||
        doc.title.toLowerCase().includes(q) ||
        doc.summary.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [category, query]);

  useGSAP(
    () => {
      if (!listRef.current) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      gsap.fromTo(
        listRef.current.querySelectorAll('[data-vault-card]'),
        { opacity: 0.4, y: 10 },
        { opacity: 1, y: 0, duration: 0.35, stagger: 0.04, ease: 'power2.out', clearProps: 'transform' }
      );
    },
    { dependencies: [category, query], scope: listRef }
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div role="tablist" aria-label="Filter governance documents" className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={category === cat}
              onClick={() => setCategory(cat)}
              className={`min-h-[42px] rounded-full px-4 py-1.5 font-ui text-xs font-bold transition-colors ${
                category === cat
                  ? 'bg-[#18244B] text-[#F6F2EA]'
                  : 'bg-[#FFFFFF] text-[#18244B] hover:bg-[#F6F2EA]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <label className="relative block w-full md:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#46516F]" aria-hidden="true" />
          <span className="sr-only">Search governance records</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search policies & filings..."
            className="w-full min-h-[44px] rounded-full border border-[#DDD6C7] bg-[#FFFFFF] pl-10 pr-4 py-2 text-sm text-[#18244B]"
          />
        </label>
      </div>

      <div ref={listRef} className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {filtered.map((doc) => (
          <article
            key={doc.id}
            data-vault-card=""
            className="rounded-3xl bg-[#FFFFFF] p-7 flex flex-col justify-between gap-4 shadow-[0_12px_32px_-24px_rgba(24,36,75,0.16)]"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-ui text-xs font-extrabold uppercase tracking-wider text-[#1F6E66]">
                  {doc.category}
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-0.5 font-ui text-[11px] font-bold ${
                    doc.href ? 'bg-[#E5F0EE] text-[#1F6E66]' : 'bg-[#F6F2EA] text-[#46516F]'
                  }`}
                >
                  {doc.href ? <FileText className="h-3 w-3" aria-hidden="true" /> : <Clock className="h-3 w-3" aria-hidden="true" />}
                  {doc.status}
                </span>
              </div>
              <h3 className="font-editorial text-2xl font-semibold text-[#18244B]">{doc.title}</h3>
              <p className="text-sm text-[#46516F] leading-relaxed">{doc.summary}</p>
            </div>

            <div className="pt-3 border-t border-[#DDD6C7] flex items-center justify-between text-xs">
              <span className="font-ui text-[#46516F]">{doc.updatedLabel}</span>
              {doc.href ? (
                <Link
                  href={doc.href}
                  className="inline-flex items-center gap-1 font-ui font-extrabold text-[#1F6E66] hover:underline"
                >
                  <span>Read Policy</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ) : (
                <span className="font-ui text-[#46516F]">Publishes once finalized</span>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
