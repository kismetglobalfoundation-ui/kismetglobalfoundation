'use client';

import { useState } from 'react';
import Image from 'next/image';
import { BookOpen, CheckCircle2, X } from 'lucide-react';
import { EBOOKS, type EbookItem } from '@/data/knowledge';
import { PreLaunchConciergeForm } from '@/components/shared/PreLaunchConciergeForm';

export function EbookLibraryClient() {
  const [selectedBook, setSelectedBook] = useState<EbookItem | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {EBOOKS.map((book) => (
          <article
            key={book.id}
            className="kgf-card-lift rounded-3xl bg-[#FFFFFF] overflow-hidden flex flex-col shadow-[0_16px_40px_-24px_rgba(24,36,75,0.18)]"
          >
            <div className="relative aspect-[3/4] w-full bg-[#18244B]">
              <Image
                src={book.coverIllustration}
                alt={`${book.title} cover artwork`}
                fill
                sizes="(max-width: 1024px) 100vw, 30vw"
                className="object-cover"
              />
            </div>

            <div className="p-7 flex-1 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <span className="inline-block rounded-full bg-[#E5F0EE] px-3 py-1 font-ui text-[11px] font-extrabold text-[#1F6E66]">
                  Free Open-Access Playbook
                </span>
                <h2 className="font-editorial text-3xl font-semibold text-[#18244B]">
                  {book.title}
                </h2>
                <p className="font-ui text-sm font-bold text-[#9A6C13]">{book.subtitle}</p>
                <p className="text-sm text-[#46516F] leading-relaxed">{book.summary}</p>

                <ul className="space-y-2 pt-2">
                  {book.keyTakeaways.map((point, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-[#46516F]">
                      <CheckCircle2 className="h-4 w-4 text-[#1F6E66] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#DDD6C7]">
                <button
                  type="button"
                  onClick={() => setSelectedBook(book)}
                  className="kgf-btn-indigo w-full"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Reserve Free Copy</span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {selectedBook && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Reserve ${selectedBook.title}`}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-[#101936]/75 p-4 overflow-y-auto"
        >
          <div className="relative w-full max-w-2xl rounded-3xl bg-[#F6F2EA] p-4 sm:p-6 shadow-2xl my-8">
            <button
              type="button"
              onClick={() => setSelectedBook(null)}
              aria-label="Close modal"
              className="absolute top-6 right-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DDD6C7] bg-[#FFFFFF] text-[#18244B] hover:bg-[#18244B] hover:text-[#F6F2EA]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <PreLaunchConciergeForm
              title={`Reserve: ${selectedBook.title}`}
              subtitle="Every Kismet playbook is 100% free. Leave your email and we will send your copy the moment final layout wraps."
              subjectPrefix={`Free Playbook Request — ${selectedBook.title}`}
              submitLabel="Reserve My Free Copy"
              extraSummaryLines={[`Requested Book: ${selectedBook.title}`]}
              fields={[
                { name: 'fullName', label: 'Your Name', type: 'text', required: true, placeholder: 'Bola Adebayo' },
                { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'you@example.com' },
                {
                  name: 'role',
                  label: 'How You Plan to Use It',
                  type: 'select',
                  options: [
                    'Community Organization / NGO',
                    'Entrepreneur / Learner / Teacher',
                    'Supporter / Foundation Partner',
                    'General Reader',
                  ],
                },
              ]}
            />
          </div>
        </div>
      )}
    </>
  );
}
