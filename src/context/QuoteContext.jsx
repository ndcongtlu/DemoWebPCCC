import React, { createContext, useContext, useEffect, useState } from 'react';

const QuoteContext = createContext(null);
const STORAGE_KEY = 'pccc_quote_list_v1';

export function QuoteProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(window.__pcccToastTimer);
    window.__pcccToastTimer = window.setTimeout(() => setToast(null), 2800);
  };

  const addToQuote = (product, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.slug === product.slug);
      if (existing) {
        return prev.map((i) =>
          i.slug === product.slug ? { ...i, qty: i.qty + qty } : i
        );
      }
      return [
        ...prev,
        {
          slug: product.slug,
          code: product.code,
          name: product.name,
          brand: product.brand,
          price: product.price,
          image: product.image,
          qty,
        },
      ];
    });
    showToast(`Đã thêm "${product.code}" vào danh sách yêu cầu báo giá`);
  };

  const updateQty = (slug, qty) => {
    if (qty <= 0) {
      removeItem(slug);
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.slug === slug ? { ...i, qty } : i))
    );
  };

  const removeItem = (slug) => {
    setItems((prev) => prev.filter((i) => i.slug !== slug));
  };

  const clearQuote = () => setItems([]);

  const totalCount = items.reduce((sum, item) => sum + item.qty, 0);

  return (
    <QuoteContext.Provider
      value={{
        items,
        totalCount,
        drawerOpen,
        setDrawerOpen,
        addToQuote,
        updateQty,
        removeItem,
        clearQuote,
        toast,
        showToast,
      }}
    >
      {children}
    </QuoteContext.Provider>
  );
}

export function useQuote() {
  const ctx = useContext(QuoteContext);
  if (!ctx) throw new Error('useQuote must be used within QuoteProvider');
  return ctx;
}
