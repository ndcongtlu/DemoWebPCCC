import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { loadAllExcelContent } from '../lib/contentLoader';

const ContentContext = createContext(null);

export function ContentProvider({ children }) {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await loadAllExcelContent();
      setContent(data);
    } catch (err) {
      setError(err?.message || 'Lỗi không xác định khi đọc file Excel.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return (
    <ContentContext.Provider
      value={{
        content,
        loading,
        error,
        reloadContent: loadData,
      }}
    >
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error('useContent must be used within ContentProvider');
  return ctx;
}
