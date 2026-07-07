/**
 * Shared auth layout with branding panel and form area.
 */

'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Printer } from 'lucide-react';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden gradient-primary">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        <div className="relative z-10 flex flex-col justify-center px-16">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center backdrop-blur">
                <Printer className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">PrintFlow</span>
            </div>
            <h2 className="text-4xl font-bold text-white mb-4 leading-tight">
              Manage your print shop with precision
            </h2>
            <p className="text-white/70 text-lg max-w-md">
              Orders, inventory, billing, and analytics — all in one powerful platform designed for printing professionals.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 bg-[#0F172A]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="lg:hidden flex items-center gap-2 mb-8 justify-center">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <Printer className="w-4 h-4 text-white" />
            </div>
            <Link href="/" className="text-xl font-bold text-white">PrintFlow</Link>
          </div>
          {children}
        </motion.div>
      </div>
    </div>
  );
}
