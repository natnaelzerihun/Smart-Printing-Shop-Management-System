/**
 * Root layout with global providers and metadata.
 */

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { QueryProvider } from '@/providers/query-provider';
import { ToastProviderWrapper } from '@/providers/toast-provider';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'PrintFlow — Smart Printing Shop Management',
  description: 'Enterprise-grade printing shop management system for modern businesses.',
  keywords: ['printing', 'shop management', 'SaaS', 'PrintFlow'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans`}>
        <QueryProvider>
          <ToastProviderWrapper>{children}</ToastProviderWrapper>
        </QueryProvider>
      </body>
    </html>
  );
}
