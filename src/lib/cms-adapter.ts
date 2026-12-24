import type { SupportedCurrency } from '@/data/site-config';
import { PROGRAMS, type ProgramItem } from '@/data/programs';
import { BOARD_SEATS, AUDIT_VAULT_DOCUMENTS, type BoardSeat, type AuditVaultItem } from '@/data/governance';
import { KNOWLEDGE_ARTICLES, EBOOKS, SEMINARS, type KnowledgeArticle, type EbookItem, type SeminarItem } from '@/data/knowledge';
import { BLOG_POSTS, type BlogPost } from '@/data/blog';
import { NEWS_ENTRIES, type NewsEntry } from '@/data/news';

export type InternationalCurrency = Exclude<SupportedCurrency, 'NGN'>;

export interface CMSAdapter {
  getPrograms(): Promise<ProgramItem[]>;
  getBoardSeats(): Promise<BoardSeat[]>;
  getAuditDocuments(): Promise<AuditVaultItem[]>;
  getKnowledgeArticles(): Promise<KnowledgeArticle[]>;
  getBlogPosts(): Promise<BlogPost[]>;
  getNewsEntries(): Promise<NewsEntry[]>;
  getEbooks(): Promise<EbookItem[]>;
  getSeminars(): Promise<SeminarItem[]>;
}

export interface InternationalCheckoutMetadata {
  donorEmail: string;
  fundAllocation?: 'core_endowment' | 'opportunity_fund' | 'partnership_programs' | 'kismet_capital' | 'unrestricted';
  programSlug?: string;
  pledgeReference: string;
  ndpaConsentTimestamp: string;
}

export interface InternationalCardGateway {
  readonly providerName: string;
  createCheckoutSession(
    currency: InternationalCurrency,
    amountMinor: number,
    metadata: InternationalCheckoutMetadata
  ): Promise<{ checkoutUrl: string; sessionReference: string }>;
  verifyWebhookSignature(rawBody: string, headers: Record<string, string | undefined>): Promise<boolean>;
}

/**
 * Phase 1 Static TypeScript CMSAdapter (Zero Runtime CMS Latency)
 * Swap cleanly for a Sanity or Supabase adapter in Phase 3 without changing UI components.
 */
export const staticCmsAdapter: CMSAdapter = {
  async getPrograms() {
    return PROGRAMS;
  },
  async getBoardSeats() {
    return BOARD_SEATS;
  },
  async getAuditDocuments() {
    return AUDIT_VAULT_DOCUMENTS;
  },
  async getKnowledgeArticles() {
    return KNOWLEDGE_ARTICLES;
  },
  async getBlogPosts() {
    return BLOG_POSTS;
  },
  async getNewsEntries() {
    return NEWS_ENTRIES;
  },
  async getEbooks() {
    return EBOOKS;
  },
  async getSeminars() {
    return SEMINARS;
  },
};
