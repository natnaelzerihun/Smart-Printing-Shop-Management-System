/**
 * Landing page with hero section and CTA.
 */

'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, BarChart3, Package, Printer, Shield, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';

const features = [
  { icon: Printer, title: 'Order Management', desc: 'Track every print job from quote to delivery' },
  { icon: Package, title: 'Inventory Control', desc: 'Real-time stock tracking with low-stock alerts' },
  { icon: BarChart3, title: 'Analytics', desc: 'Revenue, profit, and performance insights' },
  { icon: Users, title: 'Team Management', desc: 'Roles, permissions, and employee tracking' },
  { icon: Shield, title: 'Enterprise Security', desc: 'JWT auth, RBAC, audit logs, and encryption' },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0F172A]">
      <nav className="fixed top-0 w-full z-50 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <Printer className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold text-white">PrintFlow</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost" className="text-white/80 hover:text-white">Sign In</Button>
            </Link>
            <Link href="/register">
              <Button>Get Started <ArrowRight className="w-4 h-4" /></Button>
            </Link>
          </div>
        </div>
      </nav>

      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20 mb-6">
              Smart Printing Shop Management
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
              Run Your Print Shop{' '}
              <span className="text-transparent bg-clip-text gradient-primary bg-gradient-to-r from-[#2563EB] to-[#60A5FA]">
                Smarter
              </span>
            </h1>
            <p className="text-lg text-white/60 max-w-2xl mx-auto mb-10">
              The all-in-one platform to manage orders, inventory, billing, employees, and analytics —
              built for printing businesses that demand excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register">
                <Button size="lg" className="w-full sm:w-auto">
                  Start Free Trial <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-white/20 text-white hover:bg-white/5">
                  Sign In
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-lg p-6 hover:border-primary/30 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <feature.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-white/50">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/5 py-8 px-6 text-center text-sm text-white/40">
        © {new Date().getFullYear()} PrintFlow. All rights reserved.
      </footer>
    </div>
  );
}
