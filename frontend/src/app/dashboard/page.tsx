/**
 * Dashboard home page with KPI cards and charts placeholder.
 * Full analytics will be implemented in the Analytics module.
 */

'use client';

import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  DollarSign,
  Package,
  ShoppingCart,
  TrendingUp,
  Users,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuthStore } from '@/stores/auth-store';

const stats = [
  { label: "Today's Revenue", value: '$4,285', change: '+12.5%', up: true, icon: DollarSign, color: 'text-success' },
  { label: "Today's Orders", value: '24', change: '+8.2%', up: true, icon: ShoppingCart, color: 'text-primary' },
  { label: 'Pending Orders', value: '12', change: '-3', up: false, icon: Clock, color: 'text-warning' },
  { label: 'Completed Today', value: '18', change: '+5', up: true, icon: CheckCircle2, color: 'text-success' },
  { label: 'Low Inventory', value: '3', change: 'Alert', up: false, icon: Package, color: 'text-danger' },
  { label: 'Active Customers', value: '156', change: '+4', up: true, icon: Users, color: 'text-primary' },
];

const recentOrders = [
  { id: 'ORD-001', customer: 'Acme Corp', product: 'Business Cards', status: 'In Production', amount: '$450' },
  { id: 'ORD-002', customer: 'TechStart Inc', product: 'Flyers (5000)', status: 'Pending', amount: '$1,200' },
  { id: 'ORD-003', customer: 'Green Cafe', product: 'Menu Cards', status: 'Ready', amount: '$320' },
  { id: 'ORD-004', customer: 'City Events', product: 'Banners (3x6)', status: 'In Design', amount: '$890' },
  { id: 'ORD-005', customer: 'Local School', product: 'Certificates', status: 'Completed', amount: '$175' },
];

const statusColors: Record<string, string> = {
  'In Production': 'bg-primary/10 text-primary',
  Pending: 'bg-warning/10 text-warning',
  Ready: 'bg-success/10 text-success',
  'In Design': 'bg-accent/10 text-accent',
  Completed: 'bg-success/10 text-success',
};

export default function DashboardPage() {
  const { user } = useAuthStore();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">
          Welcome back, {user?.firstName} 👋
        </h1>
        <p className="text-white/50 mt-1">Here&apos;s what&apos;s happening at your print shop today.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="bg-[#1E293B] border-white/5 hover:border-white/10 transition-colors">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  <span className={`flex items-center text-xs font-medium ${stat.up ? 'text-success' : 'text-danger'}`}>
                    {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {stat.change}
                  </span>
                </div>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-xs text-white/40 mt-1">{stat.label}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 bg-[#1E293B] border-white/5">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Revenue Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center border border-dashed border-white/10 rounded-lg">
              <p className="text-white/30 text-sm">Revenue chart — Analytics module coming next</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[#1E293B] border-white/5">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-warning" />
              Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { text: 'A4 Glossy Paper — 8 sheets left', type: 'warning' },
              { text: 'Order ORD-002 delivery overdue', type: 'danger' },
              { text: 'Payment pending — TechStart Inc', type: 'warning' },
            ].map((alert) => (
              <div key={alert.text} className={`p-3 rounded-lg text-sm ${alert.type === 'danger' ? 'bg-danger/10 text-danger' : 'bg-warning/10 text-warning'}`}>
                {alert.text}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="bg-[#1E293B] border-white/5">
        <CardHeader>
          <CardTitle className="text-white">Recent Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5 text-white/40">
                  <th className="text-left py-3 px-2 font-medium">Order</th>
                  <th className="text-left py-3 px-2 font-medium">Customer</th>
                  <th className="text-left py-3 px-2 font-medium hidden md:table-cell">Product</th>
                  <th className="text-left py-3 px-2 font-medium">Status</th>
                  <th className="text-right py-3 px-2 font-medium">Amount</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-3 px-2 text-primary font-medium">{order.id}</td>
                    <td className="py-3 px-2 text-white">{order.customer}</td>
                    <td className="py-3 px-2 text-white/60 hidden md:table-cell">{order.product}</td>
                    <td className="py-3 px-2">
                      <span className={`px-2 py-1 rounded-md text-xs font-medium ${statusColors[order.status]}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-right text-white font-medium">{order.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
