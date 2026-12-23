'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { SupportedCurrency } from '@/data/site-config';
import { isSupportedCurrency } from '@/lib/currency';

interface CurrencyContextValue {
  currency: SupportedCurrency;
  setCurrency: (next: SupportedCurrency) => void;
}

const CurrencyContext = createContext<CurrencyContextValue>({
  currency: 'NGN',
  setCurrency: () => {},
});

const STORAGE_KEY = 'kgf_selected_currency';

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<SupportedCurrency>('NGN');

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const fromUrl = params.get('currency')?.toUpperCase();
      if (isSupportedCurrency(fromUrl)) {
        setCurrencyState(fromUrl);
        window.localStorage.setItem(STORAGE_KEY, fromUrl);
        return;
      }
      const saved = window.localStorage.getItem(STORAGE_KEY)?.toUpperCase();
      if (isSupportedCurrency(saved)) {
        setCurrencyState(saved);
      }
    } catch {
      // Ignore storage failures
    }
  }, []);

  const setCurrency = (next: SupportedCurrency) => {
    setCurrencyState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      const url = new URL(window.location.href);
      if (url.pathname.startsWith('/donate')) {
        url.searchParams.set('currency', next);
        window.history.replaceState({}, '', url.toString());
      }
    } catch {
      // Ignore storage/history failures
    }
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  return useContext(CurrencyContext);
}
