'use client';

import { useMemo, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { FAQ_ITEMS, type FaqItem } from '@/data/faq';

const CATEGORIES: Array<'All' | FaqItem['category']> = [
  'All',
  'About Kismet',
  'Giving & Pledges',
  'Programs & Applying',
  'Trust & Privacy',
];

/**
 * Two26-Inspired Conversational Chat-Bubble FAQ
 */
export function FaqAccordionClient() {
  const [category, setCategory] = useState<'All' | FaqItem['category']>('All');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const catOk = category === 'All' || item.category === category;
      const textOk = !q || item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q);
      return catOk && textOk;
    });
  }, [category, query]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div role="tablist" aria-label="FAQ topics" className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={category === cat}
              onClick={() => setCategory(cat)}
              className={`min-h-[44px] rounded-full px-4 py-2 font-ui text-xs font-bold transition-colors ${
                category === cat
                  ? 'bg-[#18244B] text-[#F6F2EA]'
                  : 'bg-[#FFFFFF] text-[#18244B] hover:bg-[#EFEAE0]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <label className="relative block w-full md:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#46516F]" aria-hidden="true" />
          <span className="sr-only">Search questions</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions..."
            className="w-full min-h-[44px] rounded-full border border-[#DDD6C7] bg-[#FFFFFF] pl-10 pr-4 py-2 text-sm text-[#18244B]"
          />
        </label>
      </div>

      <div className="space-y-4">
        {filtered.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id} className="space-y-2.5">
              {/* Visitor question bubble */}
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${item.id}`}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className={`flex w-full min-h-[64px] items-center justify-between gap-4 rounded-3xl px-6 py-4 text-left transition-all shadow-sm ${
                  isOpen
                    ? 'bg-[#18244B] text-[#F6F2EA]'
                    : 'bg-[#FFFFFF] text-[#18244B] hover:bg-[#EFEAE0]'
                }`}
              >
                <span className="font-ui text-base sm:text-lg font-bold">{item.question}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#D8A63B]' : 'text-[#1F6E66]'
                  }`}
                  aria-hidden="true"
                />
              </button>

              {/* Kismet conversational reply bubble */}
              {isOpen && (
                <div
                  id={`faq-panel-${item.id}`}
                  className="ml-4 sm:ml-10 rounded-3xl rounded-tl-md bg-[#E5F0EE] px-6 py-5 text-sm sm:text-base text-[#18244B] leading-relaxed"
                >
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
