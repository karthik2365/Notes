// /components/PageContent.tsx
'use client';

import React, { useState, useRef } from 'react';
import { Page, ContentBlock } from '@/lib/types';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

interface PageContentProps {
  page: Page;
  onPageUpdate: (page: Page) => void;
}

export const PageContent: React.FC<PageContentProps> = ({ page, onPageUpdate }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const mainTextareaRef = useRef<HTMLTextAreaElement>(null);

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onPageUpdate({ ...page, title: e.target.value });
  };

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onPageUpdate({ ...page, content: e.target.value });
  };

  const handleBlockTextChange = (blockId: string, text: string) => {
    const updatedBlocks = page.blocks.map(block =>
      block.id === blockId ? { ...block, afterText: text } : block
    );
    onPageUpdate({ ...page, blocks: updatedBlocks });
  };

  const detectCodeBlock = (text: string): { isCode: boolean; code: string; language: string } => {
    const lines = text.split('\n');
    const hasMultipleLines = lines.length > 2;
    const hasIndentation = lines.some(line => line.startsWith('  ') || line.startsWith('\t'));
    const hasCodePatterns = /[{}\[\];()=>]/.test(text);
    
    const isCode = hasMultipleLines && (hasIndentation || hasCodePatterns);
    
    let language = 'javascript';
    if (text.includes('def ') || text.includes('import ') && text.includes(':')) language = 'python';
    else if (text.includes('func ') || text.includes('package ')) language = 'go';
    else if (text.includes('public class') || text.includes('private ')) language = 'java';
    else if (text.includes('<?php')) language = 'php';
    else if (text.includes('<html') || text.includes('</div>')) language = 'html';
    else if (text.includes('{') && text.includes('display:')) language = 'css';
    
    return { isCode, code: text, language };
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    const pastedText = e.clipboardData.getData('text');
    const detection = detectCodeBlock(pastedText);
    
    if (detection.isCode) {
      e.preventDefault();
      
      const newCodeBlock: ContentBlock = {
        id: Date.now().toString(),
        type: 'code',
        code: detection.code,
        language: detection.language,
        afterText: ''
      };
      
      onPageUpdate({
        ...page,
        blocks: [...page.blocks, newCodeBlock]
      });
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    const imageFiles = files.filter(file => file.type.startsWith('image/'));
    
    if (imageFiles.length > 0) {
      imageFiles.forEach(file => {
        const reader = new FileReader();
        reader.onload = (event) => {
          const dataUrl = event.target?.result as string;
          const newImage = {
            id: Date.now().toString() + Math.random(),
            dataUrl,
            name: ''
          };
          
          const newImageBlock: ContentBlock = {
            id: Date.now().toString() + Math.random(),
            type: 'image',
            assetId: newImage.id,
            afterText: ''
          };
          
          onPageUpdate({
            ...page,
            images: [...(page.images || []), newImage],
            blocks: [...(page.blocks || []), newImageBlock]
          });
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach(file => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const dataUrl = event.target?.result as string;
          const newImage = {
            id: Date.now().toString() + Math.random(),
            dataUrl,
            name: ''
          };
          
          const newImageBlock: ContentBlock = {
            id: Date.now().toString() + Math.random(),
            type: 'image',
            assetId: newImage.id,
            afterText: ''
          };

          onPageUpdate({
            ...page,
            images: [...(page.images || []), newImage],
            blocks: [...page.blocks, newImageBlock]
          });
        };
        reader.readAsDataURL(file);
      }
    });
    
    e.target.value = '';
    setShowMenu(false);
  };

  const handleDeleteBlock = (blockId: string, assetId?: string) => {
    const blockIndex = page.blocks.findIndex(b => b.id === blockId);
    const deletedBlock = page.blocks[blockIndex];
    
    // Merge the afterText of the deleted block with the previous block or main content
    if (blockIndex === 0) {
      // If it's the first block, merge its afterText with main content
      onPageUpdate({
        ...page,
        content: page.content + (deletedBlock.afterText || ''),
        blocks: page.blocks.filter(block => block.id !== blockId),
        images: assetId ? page.images.filter(img => img.id !== assetId) : page.images
      });
    } else {
      // Merge afterText with the previous block's afterText
      const updatedBlocks = page.blocks.map((block, idx) => {
        if (idx === blockIndex - 1) {
          return {
            ...block,
            afterText: (block.afterText || '') + (deletedBlock.afterText || '')
          };
        }
        return block;
      }).filter(block => block.id !== blockId);
      
      onPageUpdate({
        ...page,
        blocks: updatedBlocks,
        images: assetId ? page.images.filter(img => img.id !== assetId) : page.images
      });
    }
  };

  const assetsMap = new Map((page.images || []).map(asset => [asset.id, asset]));

  return (
    <div 
      className={`flex-grow p-12 overflow-y-auto transition-all duration-300 ${isDragOver ? 'border-4 border-dashed border-blue-500 bg-neutral-800' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="max-w-4xl mx-auto pb-32">
        {/* Title Input */}
        <input
          type="text"
          value={page.title}
          onChange={handleTitleChange}
          placeholder="Untitled"
          className="text-5xl font-extrabold w-full mb-6 bg-transparent border-none focus:outline-none placeholder-gray-600"
        />
        
        {/* Main content area */}
        <div className="space-y-2">
          <div className="group relative">
            <div className="absolute -left-8 top-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button 
                onClick={() => setShowMenu(!showMenu)}
                className="w-6 h-6 bg-neutral-700 hover:bg-neutral-600 rounded flex items-center justify-center text-white text-sm transition-colors"
              >
                +
              </button>
              
              {/* Upload menu */}
              {showMenu && (
                <div className="absolute left-8 top-0 z-10">
                  <div className="bg-neutral-800 rounded-lg shadow-xl p-1 border border-neutral-700 min-w-[150px]">
                    <label className="flex items-center gap-2 px-3 py-2 hover:bg-neutral-700 rounded cursor-pointer transition-colors text-sm">
                      <span>🖼️</span>
                      <span className="text-gray-200">Upload Image</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                        multiple
                      />
                    </label>
                  </div>
                </div>
              )}
            </div>

            <textarea
              ref={mainTextareaRef}
              value={page.content || ''}
              onChange={handleContentChange}
              onPaste={handlePaste}
              placeholder="Start writing..."
              className="text-base w-full bg-transparent border-none focus:outline-none resize-none px-2 py-1 min-h-[300px] leading-relaxed placeholder-gray-600 text-gray-200"
              style={{ height: 'auto' }}
              onInput={(e) => {
                const target = e.target as HTMLTextAreaElement;
                target.style.height = 'auto';
                target.style.height = target.scrollHeight + 'px';
              }}
            />
          </div>

          {/* Render blocks (images and code) */}
          {page.blocks.map((block) => {
            switch (block.type) {
              case 'code':
                return (
                  <React.Fragment key={block.id}>
                    <div className="my-4 relative group">
                      <button
                        onClick={() => handleDeleteBlock(block.id)}
                        className="absolute top-2 right-2 px-2 py-1 bg-red-500 hover:bg-red-600 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity z-10"
                        title="Delete code block"
                      >
                        🗑️
                      </button>
                      <SyntaxHighlighter
                        language={block.language || 'javascript'}
                        style={vscDarkPlus}
                        customStyle={{
                          borderRadius: '8px',
                          padding: '16px',
                          fontSize: '14px',
                          margin: 0,
                        }}
                      >
                        {block.code || ''}
                      </SyntaxHighlighter>
                    </div>
                    <textarea
                      value={block.afterText || ''}
                      onChange={(e) => handleBlockTextChange(block.id, e.target.value)}
                      placeholder=""
                      className="text-base w-full bg-transparent border-none focus:outline-none resize-none px-2 py-1 min-h-[40px] leading-relaxed placeholder-gray-600 text-gray-200"
                      style={{ height: 'auto' }}
                      onInput={(e) => {
                        const target = e.target as HTMLTextAreaElement;
                        target.style.height = 'auto';
                        target.style.height = target.scrollHeight + 'px';
                      }}
                    />
                  </React.Fragment>
                );

              case 'image':
                const asset = block.assetId ? assetsMap.get(block.assetId) : undefined;
                if (asset) {
                  return (
                    <React.Fragment key={block.id}>
                      <div className="my-4 relative group">
                        <button
                          onClick={() => handleDeleteBlock(block.id, block.assetId)}
                          className="absolute top-2 right-2 p-1.5 bg-black/60 hover:bg-black/80 text-white rounded opacity-0 group-hover:opacity-100 transition-opacity z-10 text-xs"
                          title="Delete image"
                        >
                          ✕
                        </button>
                        <img 
                          src={asset.dataUrl} 
                          alt="Uploaded image" 
                          className="w-full h-auto rounded-lg" 
                          style={{ maxHeight: '600px', objectFit: 'cover' }}
                        />
                      </div>
                      <textarea
                        value={block.afterText || ''}
                        onChange={(e) => handleBlockTextChange(block.id, e.target.value)}
                        placeholder=""
                        className="text-base w-full bg-transparent border-none focus:outline-none resize-none px-2 py-1 min-h-[40px] leading-relaxed placeholder-gray-600 text-gray-200"
                        style={{ height: 'auto' }}
                        onInput={(e) => {
                          const target = e.target as HTMLTextAreaElement;
                          target.style.height = 'auto';
                          target.style.height = target.scrollHeight + 'px';
                        }}
                      />
                    </React.Fragment>
                  );
                }
                return null;

              default:
                return null;
            }
          })}
        </div>
      </div>
    </div>
  );
};
