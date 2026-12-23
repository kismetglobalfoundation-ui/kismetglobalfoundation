'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, FileText, Clock } from 'lucide-react';
import { SEMINARS } from '@/data/knowledge';
import { DocumentaryFrame } from '@/components/shared/DocumentaryFrame';

export function SeminarTheaterClient() {
  const [openTranscriptId, setOpenTranscriptId] = useState<string | null>(SEMINARS[0]?.id ?? null);

  return (
    <div className="space-y-8">
      {SEMINARS.map((sem) => {
        const isOpen = openTranscriptId === sem.id;
        return (
          <article
            key={sem.id}
            className="rounded-xl border border-[#DDD6C7] bg-[#FFFFFF] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          >
            <div className="lg:col-span-5 p-4 sm:p-6 bg-[#F6F2EA]/60 border-b lg:border-b-0 lg:border-r border-[#DDD6C7]">
              <DocumentaryFrame photoKey={sem.photoKey} aspect="16/10" />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded bg-[#E5F0EE] px-2.5 py-0.5 font-data text-[11px] font-semibold uppercase text-[#1F6E66]">
                    {sem.format}
                  </span>
                  <span className="inline-flex items-center gap-1 font-data text-xs text-[#46516F]">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {sem.duration}
                  </span>
                </div>

                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#18244B]">
                  {sem.title}
                </h2>
                <p className="font-data text-xs text-[#9A6C13] font-semibold">{sem.statusLabel}</p>
                <p className="text-sm sm:text-base text-[#46516F] leading-relaxed">{sem.summary}</p>
              </div>

              <div className="border-t border-[#DDD6C7] pt-4">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenTranscriptId(isOpen ? null : sem.id)}
                  className="inline-flex min-h-[44px] items-center gap-2 font-ui text-sm font-bold text-[#18244B] hover:text-[#1F6E66]"
                >
                  <FileText className="h-4 w-4 text-[#1F6E66]" aria-hidden="true" />
                  <span>{isOpen ? 'Hide Accessible Transcript Notice' : 'Read Accessible Transcript Notice'}</span>
                  {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </button>
                {isOpen && (
                  <div className="mt-3 rounded-lg bg-[#F6F2EA] border border-[#DDD6C7] p-4 text-sm text-[#46516F] leading-relaxed">
                    {sem.transcriptPreview}
                  </div>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
