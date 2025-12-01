// /app/page.tsx

'use client';

import { useState, useMemo, useEffect } from 'react';
import { useLocalStorage } from '@/lib/useLocalStorage';
import { Page } from '@/lib/types';
import { Sidebar } from '@/components/Sidebar';
import { PageContent } from '@/components/PageContent';
import { WelcomeScreen } from '@/components/WelcomeScreen';

const LOCAL_STORAGE_KEY = 'userId';

const EMPTY_PAGE: Page = {
    id: '',
    title: '',
    content: '',
    blocks: [],
    images: [],
    lastEdited: 0
};


export default function Home() {
  const [pages, setPages] = useLocalStorage<Page[]>(LOCAL_STORAGE_KEY, []);
  const [currentPageId, setCurrentPageId] = useState<string>('');
  const [isHydrated, setIsHydrated] = useState(false);

  // Load currentPageId from localStorage after hydration
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedPageId = localStorage.getItem('currentPageId') || '';
      setCurrentPageId(savedPageId);
      setIsHydrated(true);
    }
  }, []);

  // Save currentPageId to localStorage whenever it changes
  useEffect(() => {
    if (isHydrated && typeof window !== 'undefined') {
      localStorage.setItem('currentPageId', currentPageId);
    }
  }, [currentPageId, isHydrated]);

  // Clean up unrelated localStorage entries on mount (one-time cleanup)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const keysToKeep = [LOCAL_STORAGE_KEY, 'currentPageId'];
      const allKeys = Object.keys(localStorage);

      allKeys.forEach(key => {
        if (!keysToKeep.includes(key)) {
          try {
            localStorage.removeItem(key);
          } catch (e) {
            console.error('Failed to remove key:', key);
          }
        }
      });
    }
  }, []);

  useEffect(() => {
    // Only auto-select if the current page was deleted
    if (pages.length > 0 && currentPageId && !pages.find(p => p.id === currentPageId)) {
        setCurrentPageId(pages[0].id);
    } else if (pages.length === 0) {
        setCurrentPageId('');
    }
  }, [pages, currentPageId]);

  const currentPage = useMemo(() => {
    const foundPage = pages.find(p => p.id === currentPageId);

    if (foundPage) {
        return {
            ...foundPage,
            blocks: foundPage.blocks || [], 
            images: foundPage.images || [], 
        } as Page;
    }
    return EMPTY_PAGE;

  }, [pages, currentPageId]);
  // ... (handleAddPage, handlePageUpdate, handlePageDelete functions remain the same)

  const handleAddPage = () => {
    const newPage: Page = {
      id: Date.now().toString(), 
      title: 'New Page',
      content: '',
      blocks: [], 
      images: [], 
      lastEdited: Date.now(),
    };

    setPages(prevPages => [...prevPages, newPage]);
    setCurrentPageId(newPage.id);
  };

  const handlePageUpdate = (updatedPage: Page) => {
    setPages(prevPages => 
      prevPages.map(p => 
        p.id === updatedPage.id 
          ? { ...updatedPage, lastEdited: Date.now() } 
          : p
      )
    );
  };

  const handlePageDelete = (id: string) => {
      setPages(prevPages => {
          const updatedPages = prevPages.filter(p => p.id !== id);
          return updatedPages;
      });
  };

  return (
    <div className="flex h-screen bg-black text-white">
      {/* Sidebar */}
      <Sidebar
        pages={pages}
        currentPageId={currentPageId}
        onPageSelect={setCurrentPageId}
        onPageAdd={handleAddPage}
        onPageDelete={handlePageDelete}
      />

      {/* Main Content Area */}
      {pages.length === 0 || !currentPageId ? (
        <WelcomeScreen onCreatePage={handleAddPage} />
      ) : (
        <PageContent
          page={currentPage} 
          onPageUpdate={handlePageUpdate}
        />
      )}
    </div>
  );
}