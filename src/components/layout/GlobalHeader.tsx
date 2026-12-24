'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  X,
  ChevronDown,
  ArrowRight,
  Globe,
  Calendar,
  Sun,
  Moon,
  Layers,
  BarChart3,
  Briefcase,
  Coins,
  FlaskConical,
  Compass,
  ShieldCheck,
  Newspaper,
  BookOpen,
  BookMarked,
  UserPlus,
  Users,
  Handshake,
  FileCheck2,
  PhoneCall,
  HelpCircle,
  Scale,
  Camera,
  BookCopy,
  type LucideIcon,
} from 'lucide-react';
import { BrandMark } from './BrandMark';
import { useCurrency } from './CurrencyProvider';
import { useTheme } from './ThemeProvider';
import { SUPPORTED_CURRENCIES } from '@/lib/currency';
import { SITE_CONFIG, type SupportedCurrency } from '@/data/site-config';
import { ShiningIcon, type IconTone } from '@/components/shared/ShiningIcon';

interface NavMenuItem {
  label: string;
  desc: string;
  href: string;
  badge?: string;
  icon: LucideIcon;
  tone: IconTone;
}

const MEGA_MENUS: Record<string, NavMenuItem[]> = {
  work: [
    { label: 'All 6 Core Pillars', desc: 'Skills, funding, health, solar, food & relief', href: '/programs', badge: '6 Pillars', icon: Layers, tone: 'teal' },
    { label: 'Annual Impact', desc: 'Year-One goals & honest open audits', href: '/impact', icon: BarChart3, tone: 'gold' },
    { label: 'Skills to Work', desc: 'Free training & paid apprenticeships', href: '/programs/skills-to-work', icon: Briefcase, tone: 'indigo' },
    { label: 'Capital Access', desc: 'Fair funding for everyday shops', href: '/programs/capital-access', icon: Coins, tone: 'terracotta' },
    { label: 'Kismet Lab', desc: 'Open research & honest lessons', href: '/programs/kismet-lab', icon: FlaskConical, tone: 'indigo' },
    { label: 'Open Window', desc: 'Quick seed grants for local ideas', href: '/programs/open-window', icon: Compass, tone: 'teal' },
  ],
  foundation: [
    { label: 'About & Governance', desc: 'Founder story, team, values & Board', href: '/about', icon: ShieldCheck, tone: 'indigo' },
    { label: 'Gallery', desc: 'Photos & previews across our pillars', href: '/gallery', badge: 'Photos', icon: Camera, tone: 'terracotta' },
    { label: 'News & Pressroom', desc: 'Official news & brand logos', href: '/news', badge: 'Press', icon: Newspaper, tone: 'gold' },
    { label: 'Blog & Essays', desc: 'Stories on fair funding, leadership & dignity', href: '/blog', icon: BookOpen, tone: 'teal' },
    { label: 'Free Playbooks', desc: 'Open guides anyone can read', href: '/ebooks', icon: BookMarked, tone: 'gold' },
    { label: 'Events & Seminars', desc: 'Lagos town halls & open talks', href: '/events', icon: Calendar, tone: 'teal' },
    { label: 'Knowledge Hub', desc: 'Articles, briefs & open research', href: '/knowledge', icon: BookCopy, tone: 'indigo' },
    { label: 'Careers & Fellowships', desc: 'Help build Kismet from day one', href: '/careers', badge: 'Open', icon: UserPlus, tone: 'terracotta' },
  ],
  community: [
    { label: 'Join Us', desc: 'Volunteer Corps, members & giving circles', href: '/join', badge: 'Corps', icon: Users, tone: 'teal' },
    { label: 'Partner With Us', desc: 'Work side by side with our team', href: '/partner', icon: Handshake, tone: 'gold' },
    { label: 'Apply (Free)', desc: 'Simple rules—never any fee', href: '/apply', icon: FileCheck2, tone: 'indigo' },
    { label: 'Contact & Call', desc: 'WhatsApp, phone, email or call', href: '/contact', badge: 'Desk', icon: PhoneCall, tone: 'terracotta' },
    { label: 'Questions & FAQ', desc: 'Plain answers to common questions', href: '/faq', icon: HelpCircle, tone: 'teal' },
    { label: 'Ethical Giving', desc: 'Our 20% donor limit & clean charter', href: '/governance/donor-acceptance-policy', icon: Scale, tone: 'indigo' },
  ],
};

const DRAWER_GROUPS = [
  {
    heading: 'OUR MISSION & PROGRAMS',
    items: [
      { num: '01', label: 'Home', href: '/' },
      { num: '02', label: 'All Programs', href: '/programs', badge: '6 Pillars' },
      { num: '03', label: 'Impact & Transparency', href: '/impact' },
      { num: '04', label: 'About & Governance', href: '/about' },
      { num: '05', label: 'Apply for Support', href: '/apply', badge: 'Free' },
    ],
  },
  {
    heading: 'GALLERY, PRESS & STORIES',
    items: [
      { num: '06', label: 'Gallery', href: '/gallery', badge: 'Photos' },
      { num: '07', label: 'News & Pressroom', href: '/news' },
      { num: '08', label: 'Blog & Essays', href: '/blog' },
      { num: '09', label: 'Free Playbooks', href: '/ebooks' },
      { num: '10', label: 'Events & Seminars', href: '/events' },
    ],
  },
  {
    heading: 'GET INVOLVED & DESK',
    items: [
      { num: '11', label: 'Join / Sign Up', href: '/join', badge: 'Community' },
      { num: '12', label: 'Partner & Volunteer', href: '/partner' },
      { num: '13', label: 'Careers & Fellowships', href: '/careers', badge: 'Open' },
      { num: '14', label: 'Contact & Book Call', href: '/contact', badge: 'Desk' },
      { num: '15', label: 'Questions & FAQ', href: '/faq' },
    ],
  },
];

/**
 * Renalytica-Inspired Navigation Pane with Icon-Illustrated Mega-Dropdowns
 * + Reduced-Viewport-Only Right-Slide Obsidian Side Panel + Light/Dark Switcher
 */
export function GlobalHeader() {
  const pathname = usePathname();
  const { currency, setCurrency } = useCurrency();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<'work' | 'foundation' | 'community' | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    if (drawerOpen) {
      document.body.classList.add('drawer-open');
      document.body.style.overflow = 'hidden';
      closeBtnRef.current?.focus();
    } else {
      document.body.classList.remove('drawer-open');
      document.body.style.overflow = '';
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        setOpenMenu(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('drawer-open');
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const donateHref = `/donate?currency=${currency}`;
  const isDark = theme === 'dark';

  return (
    <>
      <header
        data-persistent-header
        onMouseLeave={() => setOpenMenu(null)}
        className={`kgf-site-header fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FFFFFF]/95 backdrop-blur-xl border-b border-[#DDD6C7] shadow-[0_10px_30px_-18px_rgba(24,36,75,0.2)]'
            : 'bg-[#F6F2EA]/94 backdrop-blur-md border-b border-[#DDD6C7]/55'
        }`}
      >
        <div className="kgf-container relative flex h-20 items-center justify-between gap-3">
          {/* Left: Approved Concept 08 Brand Lockup */}
          <Link
            href="/"
            aria-label="Kismet Global Foundation Home"
            className="flex items-center shrink-0"
          >
            <span className="hidden sm:inline-flex">
              <BrandMark variant="wordmark" surface={isDark ? 'dark' : 'light'} />
            </span>
            <span className="inline-flex sm:hidden">
              <BrandMark variant="monogram" surface={isDark ? 'dark' : 'light'} />
            </span>
          </Link>

          {/* Center: Full Desktop Nav (>= xl / 1280px) with Icon-Illustrated Mega-Dropdowns */}
          <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-1.5">
            <Link
              href="/programs"
              className="inline-flex shrink-0 whitespace-nowrap items-center gap-2 rounded-full border border-[#1F6E66]/35 bg-[#1F6E66]/8 px-3.5 py-2 font-ui text-xs font-extrabold uppercase tracking-wider text-[#1F6E66] hover:bg-[#1F6E66] hover:text-[#FFFFFF] transition-colors"
            >
              <span className="h-2 w-2 rounded-full bg-[#1F6E66] animate-pulse" aria-hidden="true" />
              <span>Programs</span>
            </Link>

            {(['work', 'foundation', 'community'] as const).map((key) => {
              const label =
                key === 'work' ? 'Our Work' : key === 'foundation' ? 'Foundation' : 'Community';
              const isOpen = openMenu === key;
              return (
                <div
                  key={key}
                  className="relative shrink-0"
                  onMouseEnter={() => setOpenMenu(key)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenMenu(isOpen ? null : key)}
                    className={`inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full px-3.5 py-2 font-ui text-xs font-extrabold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                      isOpen
                        ? 'bg-[#18244B] text-[#F6F2EA]'
                        : 'text-[#18244B] hover:bg-[#EFEAE0]'
                    }`}
                  >
                    <span>{label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-[#D8A63B]' : ''}`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="absolute left-1/2 top-full pt-3 -translate-x-1/2 w-[640px] z-50">
                      <div className="kgf-mega-panel rounded-2xl border border-[#DDD6C7] bg-[#FFFFFF] p-5 shadow-[0_32px_72px_-20px_rgba(24,36,75,0.34)] animate-[kgf-bm-rise_0.22s_cubic-bezier(0.16,1,0.3,1)_both]">
                        <div className="grid grid-cols-2 gap-2.5">
                          {MEGA_MENUS[key].map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setOpenMenu(null)}
                              className="group rounded-xl p-3.5 hover:bg-[#F6F2EA] transition-all flex items-start gap-3.5"
                            >
                              <ShiningIcon icon={item.icon} tone={item.tone} size="sm" />
                              <div className="min-w-0 flex-1 flex flex-col gap-1">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="font-ui text-sm font-extrabold text-[#18244B] group-hover:text-[#1F6E66] truncate">
                                    {item.label}
                                  </span>
                                  {item.badge && (
                                    <span className="rounded-full bg-[#E5F0EE] px-2 py-0.5 font-data text-[10px] font-semibold text-[#1F6E66] shrink-0">
                                      {item.badge}
                                    </span>
                                  )}
                                </div>
                                <span className="text-xs text-[#46516F] leading-snug">{item.desc}</span>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            <Link
              href="/gallery"
              className="shrink-0 whitespace-nowrap rounded-full px-3 py-2 font-ui text-xs font-extrabold uppercase tracking-[0.08em] text-[#18244B] hover:bg-[#EFEAE0] transition-colors"
            >
              Gallery
            </Link>

            <Link
              href="/contact"
              className="shrink-0 whitespace-nowrap rounded-full px-3 py-2 font-ui text-xs font-extrabold uppercase tracking-[0.08em] text-[#18244B] hover:bg-[#EFEAE0] transition-colors"
            >
              Contact
            </Link>
          </nav>

          {/* Right Actions: Theme Switcher + Currency + Join + Donate + Reduced-Viewport-Only MENU */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DDD6C7] bg-[#FFFFFF] text-[#18244B] hover:border-[#D8A63B] hover:text-[#C85A17] transition-all cursor-pointer shrink-0"
            >
              {isDark ? (
                <Sun className="h-4 w-4 text-[#D8A63B]" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <label className="hidden md:flex items-center gap-1.5 rounded-full border border-[#DDD6C7] bg-[#FFFFFF] px-3 py-1.5 text-xs font-ui font-bold text-[#18244B] cursor-pointer">
              <Globe className="h-3.5 w-3.5 text-[#1F6E66]" aria-hidden="true" />
              <span className="sr-only">Currency</span>
              <select
                aria-label="Select giving currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value as SupportedCurrency)}
                className="bg-transparent text-xs font-ui font-bold text-[#18244B] outline-none cursor-pointer"
              >
                {SUPPORTED_CURRENCIES.map((code) => (
                  <option key={code} value={code}>
                    {code}
                  </option>
                ))}
              </select>
            </label>

            <Link
              href="/join"
              className="hidden sm:inline-flex min-h-[42px] items-center justify-center rounded-full border border-[#18244B] px-4 py-1.5 font-ui text-xs font-extrabold uppercase tracking-wider text-[#18244B] hover:bg-[#18244B] hover:text-[#F6F2EA] transition-colors whitespace-nowrap"
            >
              Join
            </Link>

            <Link
              href={donateHref}
              className="kgf-cta-primary !min-h-[42px] sm:!min-h-[44px] !px-3.5 sm:!px-5 !py-2 !text-sm sm:!text-[1.1rem] whitespace-nowrap"
            >
              Donate
            </Link>

            {/* Reduced Viewport / Mobile-ONLY Capsule MENU Button (`xl:hidden`) */}
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation side panel"
              aria-expanded={drawerOpen}
              aria-controls="kgf-side-panel"
              className="xl:hidden inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#18244B]/25 bg-[#18244B] px-3.5 py-2 font-data text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F6F2EA] hover:bg-[#101936] transition-colors cursor-pointer"
            >
              <span className="grid grid-cols-2 gap-0.5" aria-hidden="true">
                <span className="h-1 w-1 rounded-full bg-[#D8A63B]" />
                <span className="h-1 w-1 rounded-full bg-[#F6F2EA]" />
                <span className="h-1 w-1 rounded-full bg-[#F6F2EA]" />
                <span className="h-1 w-1 rounded-full bg-[#D8A63B]" />
              </span>
              <span className="hidden sm:inline">Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Right-Slide Dark Obsidian Side Panel (Reduced Viewport & Mobile) */}
      {drawerOpen && (
        <div className="fixed inset-0 z-[90] flex justify-end">
          <div
            aria-hidden="true"
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-[#080E1E]/75 backdrop-blur-sm transition-opacity"
          />

          <aside
            id="kgf-side-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Kismet Global Foundation Navigation"
            className="kgf-dark relative z-10 flex h-[100dvh] w-full max-w-[420px] flex-col bg-[#101936] text-[#F6F2EA] border-l border-[#F6F2EA]/12 shadow-[-18px_0_54px_rgba(0,0,0,0.7)]"
          >
            <div className="flex h-20 shrink-0 items-center justify-between border-b border-[#F6F2EA]/12 bg-[#18244B] px-6">
              <BrandMark variant="wordmark" surface="dark" />
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F6F2EA]/20 bg-[#101936] text-[#D8A63B] hover:border-[#D8A63B] transition-colors cursor-pointer"
                >
                  {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                </button>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close side panel"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F6F2EA]/20 bg-[#101936] text-[#F6F2EA] hover:border-[#D8A63B] hover:text-[#D8A63B] transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-7">
              <div className="rounded-2xl border border-[#F6F2EA]/14 bg-[#18244B] p-5 space-y-3.5">
                <div className="flex items-center gap-2 font-data text-[11px] font-semibold uppercase tracking-wider text-[#D8A63B]">
                  <span className="h-2 w-2 rounded-full bg-[#1F6E66] shrink-0" aria-hidden="true" />
                  <span>{SITE_CONFIG.primaryTagline}</span>
                </div>
                <p className="text-xs text-[#F6F2EA]/80 leading-relaxed">
                  Join our founding circle, book a partnership briefing, or explore programs built for
                  a fair start.
                </p>
                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <Link
                    href="/join"
                    onClick={() => setDrawerOpen(false)}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-full border border-[#F6F2EA]/25 bg-[#101936] px-3 py-2 font-ui text-xs font-bold text-[#F6F2EA] hover:border-[#D8A63B]"
                  >
                    Join KGF →
                  </Link>
                  <Link
                    href={donateHref}
                    onClick={() => setDrawerOpen(false)}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-full bg-[#C85A17] px-3 py-2 font-ui text-xs font-bold text-[#FFFFFF] hover:bg-[#AE4C11]"
                  >
                    Donate Now
                  </Link>
                </div>
              </div>

              {DRAWER_GROUPS.map((group) => (
                <div key={group.heading} className="space-y-2">
                  <p className="font-data text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#D8A63B]">
                    {group.heading}
                  </p>
                  <nav className="divide-y divide-[#F6F2EA]/8">
                    {group.items.map((item) => {
                      const active = pathname === item.href;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setDrawerOpen(false)}
                          className={`group flex min-h-[48px] items-center justify-between gap-3 py-2.5 transition-colors ${
                            active ? 'text-[#D8A63B]' : 'text-[#F6F2EA] hover:text-[#D8A63B]'
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <span className="font-data text-[11px] font-semibold text-[#D8A63B]">
                              {item.num}
                            </span>
                            <span className="font-ui text-sm font-bold">{item.label}</span>
                          </span>
                          {item.badge ? (
                            <span className="rounded-full bg-[#1F6E66]/35 border border-[#1F6E66] px-2.5 py-0.5 font-data text-[10px] font-semibold text-[#F6F2EA]">
                              {item.badge}
                            </span>
                          ) : (
                            <ArrowRight className="h-4 w-4 opacity-45 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" aria-hidden="true" />
                          )}
                        </Link>
                      );
                    })}
                  </nav>
                </div>
              ))}
            </div>

            <div className="shrink-0 border-t border-[#F6F2EA]/12 bg-[#18244B] px-6 py-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  {SUPPORTED_CURRENCIES.map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setCurrency(code)}
                      className={`min-h-[34px] px-2.5 rounded-full font-data text-[11px] font-semibold transition-colors cursor-pointer ${
                        currency === code
                          ? 'bg-[#D8A63B] text-[#18244B]'
                          : 'bg-[#101936] text-[#F6F2EA]/80 hover:text-[#F6F2EA]'
                      }`}
                    >
                      {code}
                    </button>
                  ))}
                </div>
                <a
                  href={SITE_CONFIG.calcomUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full bg-[#1F6E66] px-3 py-1 font-ui text-xs font-bold text-[#FFFFFF] hover:bg-[#195a53]"
                >
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Book Call</span>
                </a>
              </div>
              <p className="font-data text-[10px] uppercase tracking-[0.14em] text-[#F6F2EA]/55 text-center">
                FORTUNE, MADE FAIR · {isDark ? 'DARK MODE' : 'LIGHT MODE'}
              </p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
