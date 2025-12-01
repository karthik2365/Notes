// /components/Sidebar.tsx (Final, Corrected Version)

'use client';

import React, { useState, useEffect } from 'react';
import { Page } from '@/lib/types';

interface SidebarProps {
  pages: Page[];
  currentPageId: string;
  onPageSelect: (id: string) => void;
  onPageAdd: () => void;
  onPageDelete: (id: string) => void; 
}

export const Sidebar: React.FC<SidebarProps> = ({
  pages,
  currentPageId,
  onPageSelect,
  onPageAdd,
  onPageDelete, 
}) => {
  // FIX: Use isMounted for hydration safety
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);
  
  // Handler for delete confirmation
  const handleDelete = (e: React.MouseEvent, id: string, title: string) => {
      e.stopPropagation(); // Stop the click from selecting the page
      if (window.confirm(`Are you sure you want to delete the page "${title || 'Untitled'}"?`)) {
          onPageDelete(id);
      }
  }

  const pageListContent = 
    !isMounted ? (
      <p className="text-gray-400 text-sm animate-pulse">Loading pages...</p>
    ) : 
    pages.length === 0 ? (
      <p className="text-gray-400 text-sm">No pages yet. Add one!</p>
    ) : (
      pages.map((page) => (
        <div
          key={page.id}
          onClick={() => onPageSelect(page.id)}
          className={`p-2 rounded cursor-pointer transition duration-150 truncate flex justify-between items-center group ${
            page.id === currentPageId ? 'bg-neutral-800 font-semibold' : 'hover:bg-neutral-800'
          }`}
        >
            <span className="truncate">📄 {page.title || 'Untitled'}</span>
            
            {/* Delete button, visible on hover or if currently selected */}
            <button
                onClick={(e) => handleDelete(e, page.id, page.title)}
                className={`p-1 ml-2 text-gray-400 hover:text-red-400 ${
                    page.id === currentPageId ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                }`}
                title="Delete page"
            >
                🗑️
            </button>
        </div>
      ))
    );

  return (
    <div className="w-64 flex-shrink-0 bg-neutral-900 text-white h-screen flex flex-col p-4">
      <div className="flex justify-between items-center mb-4">
        <button
          onClick={() => onPageSelect('')}
          className="text-xl font-bold hover:text-gray-300 transition cursor-pointer"
          title="Go to home"
        >
          📚 Pages
        </button>
        <button
          onClick={onPageAdd}
          className="p-1 rounded hover:bg-neutral-800 transition duration-150"
          title="Add new page"
        >
          ➕
        </button>
      </div>
      <div className="overflow-y-auto flex-grow">
        {pageListContent} 
      </div>
    </div>
  );
};