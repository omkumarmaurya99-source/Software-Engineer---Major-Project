import React, { createContext, useContext, useEffect, useState } from 'react';
import { CartItem, LanguageCode, NewLanguageCode, TranslationEntry, TranslationStatus } from '../types';
import { INITIAL_STUDIO_STRINGS } from '../data/storefrontTranslations';

interface BhashaKitContextValue {
  activeLanguage: LanguageCode;
  setActiveLanguage: (lang: LanguageCode) => void;
  cart: CartItem[];
  addToCart: (productId: string) => void;
  updateCartQty: (productId: string, qty: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  studioStrings: TranslationEntry[];
  updateTranslationText: (key: string, lang: NewLanguageCode, text: string) => void;
  transitionTranslationStatus: (
    key: string,
    lang: NewLanguageCode,
    nextStatus: TranslationStatus,
    reviewNote?: string
  ) => void;
  assignTranslator: (key: string, lang: NewLanguageCode, translator: string) => void;
  resetStudioDemo: () => void;
}

const BhashaKitContext = createContext<BhashaKitContextValue | null>(null);

const STORAGE_KEYS = {
  lang: 'bhashakit_active_lang_v1',
  cart: 'bhashakit_cart_v1',
  studio: 'bhashakit_studio_strings_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const BhashaKitProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeLanguage, setActiveLanguageState] = useState<LanguageCode>(() =>
    readStorage<LanguageCode>(STORAGE_KEYS.lang, 'hi')
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(STORAGE_KEYS.cart, [{ productId: 'prod-1', quantity: 1 }])
  );
  const [studioStrings, setStudioStrings] = useState<TranslationEntry[]>(() =>
    readStorage<TranslationEntry[]>(STORAGE_KEYS.studio, INITIAL_STUDIO_STRINGS)
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.lang, JSON.stringify(activeLanguage));
    } catch {
      // Ignore quota errors in private browsing
    }
  }, [activeLanguage]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.studio, JSON.stringify(studioStrings));
    } catch {
      // Ignore
    }
  }, [studioStrings]);

  const setActiveLanguage = (lang: LanguageCode) => setActiveLanguageState(lang);

  const addToCart = (productId: string) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === productId);
      if (existing) {
        return prev.map((i) =>
          i.productId === productId ? { ...i, quantity: Math.min(10, i.quantity + 1) } : i
        );
      }
      return [...prev, { productId, quantity: 1 }];
    });
  };

  const updateCartQty = (productId: string, qty: number) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((i) => i.productId !== productId));
      return;
    }
    const clamped = Math.min(10, Math.max(1, Math.floor(qty)));
    setCart((prev) => prev.map((i) => (i.productId === productId ? { ...i, quantity: clamped } : i)));
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((i) => i.productId !== productId));
  };

  const clearCart = () => setCart([]);

  const updateTranslationText = (key: string, lang: NewLanguageCode, text: string) => {
    setStudioStrings((prev) =>
      prev.map((entry) => {
        if (entry.key !== key) return entry;
        return {
          ...entry,
          translations: {
            ...entry.translations,
            [lang]: {
              ...entry.translations[lang],
              text,
              lastUpdated: new Date().toISOString().slice(0, 10),
            },
          },
        };
      })
    );
  };

  const transitionTranslationStatus = (
    key: string,
    lang: NewLanguageCode,
    nextStatus: TranslationStatus,
    reviewNote?: string
  ) => {
    setStudioStrings((prev) =>
      prev.map((entry) => {
        if (entry.key !== key) return entry;
        return {
          ...entry,
          translations: {
            ...entry.translations,
            [lang]: {
              ...entry.translations[lang],
              status: nextStatus,
              reviewNote: reviewNote ?? entry.translations[lang].reviewNote,
              lastUpdated: new Date().toISOString().slice(0, 10),
            },
          },
        };
      })
    );
  };

  const assignTranslator = (key: string, lang: NewLanguageCode, translator: string) => {
    setStudioStrings((prev) =>
      prev.map((entry) => {
        if (entry.key !== key) return entry;
        return {
          ...entry,
          translations: {
            ...entry.translations,
            [lang]: {
              ...entry.translations[lang],
              translator,
            },
          },
        };
      })
    );
  };

  const resetStudioDemo = () => {
    setStudioStrings(INITIAL_STUDIO_STRINGS);
  };

  return (
    <BhashaKitContext.Provider
      value={{
        activeLanguage,
        setActiveLanguage,
        cart,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        studioStrings,
        updateTranslationText,
        transitionTranslationStatus,
        assignTranslator,
        resetStudioDemo,
      }}
    >
      {children}
    </BhashaKitContext.Provider>
  );
};

export function useBhashaKit() {
  const ctx = useContext(BhashaKitContext);
  if (!ctx) throw new Error('useBhashaKit must be used within BhashaKitProvider');
  return ctx;
}
