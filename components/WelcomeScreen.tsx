// /components/WelcomeScreen.tsx

'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface WelcomeScreenProps {
  onCreatePage: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onCreatePage }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex-grow flex items-center justify-center p-12"
    >
      <div className="max-w-2xl text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-6xl font-extrabold mb-4">📝 Notes</h1>
          <p className="text-xl text-gray-400">Your minimal, local-first note-taking app</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="space-y-6 mb-10"
        >
          <div className="text-left bg-neutral-900 p-6 rounded-lg border border-neutral-800">
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <span className="text-2xl">✨</span> Getting Started
            </h3>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-green-400 mt-1">•</span>
                <span>Click the <strong>➕</strong> button in the sidebar to create your first page</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 mt-1">•</span>
                <span>Start typing to write your notes and thoughts</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 mt-1">•</span>
                <span>Drag and drop images directly into your pages</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 mt-1">•</span>
                <span>All your data is stored locally in your browser - no cloud, no tracking</span>
              </li>
            </ul>
          </div>

          <div className="text-left bg-neutral-900 p-6 rounded-lg border border-neutral-800">
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <span className="text-2xl">🎨</span> Features
            </h3>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-1">•</span>
                <span><strong>Multiple pages:</strong> Organize your notes across different pages</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-1">•</span>
                <span><strong>Rich content:</strong> Mix text and images seamlessly</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-1">•</span>
                <span><strong>Auto-save:</strong> Your changes are saved automatically</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-1">•</span>
                <span><strong>Privacy-first:</strong> Everything stays on your device</span>
              </li>
            </ul>
          </div>
        </motion.div>

        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onCreatePage}
          className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors text-lg shadow-lg"
        >
          Create Your First Page →
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="mt-6 text-sm text-gray-500"
        >
          Press <kbd className="px-2 py-1 bg-neutral-800 rounded border border-neutral-700">Ctrl</kbd> to see keyboard shortcuts (coming soon)
        </motion.p>
      </div>
    </motion.div>
  );
};
