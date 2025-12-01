// /app/layout.tsx

import type { Metadata } from 'next';
// CRITICAL: Ensure this line imports the styles
import './globals.css'; 

export const metadata: Metadata = {
  title: 'Notion Minimal Clone',
  description: 'A local storage based page manager built with Next.js and TypeScript.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      {/* The body tag often defaults to a dark background in some development environments. */}
      {/* We rely on the app's main div to set the white background. */}
      <body>
        {children}
      </body>
    </html>
  );
}