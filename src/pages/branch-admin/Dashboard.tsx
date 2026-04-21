import { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';

import {
    ShoppingCart, Star, TrendingUp, AlertCircle, ShoppingBag,
    ArrowUpRight, ArrowDownRight, Clock, Wallet
} from 'lucide-react';


const BranchDashboard = () => {
    const { user, orders, inventory, getStats, lowStockCount } = useApp();
    const [branchStats, setBranchStats] = useState<any>(null);

    useEffect(() => {
        getStats()
            .then(data => setBranchStats(data))
            .catch(err => console.error('Failed to fetch stats:', err));
    }, [orders, inventory]);

    const todaySales = parseFloat(branchStats?.stats?.todaySales || 0);
    const activeOrders = branchStats?.stats?.activeOrders || 0;
    const todayOrders = branchStats?.stats?.todayOrders || 0;

    const stats = [
        { label: 'Today\'s Sales', value: `₦${todaySales.toLocaleString()}`, icon: <TrendingUp className="w-6 h-6" />, color: 'text-success', bg: 'bg-success/10', trend: '+12.5%', trendUp: true },
        { label: 'Active Orders', value: activeOrders.toString(), icon: <Clock className="w-6 h-6" />, color: 'text-primary', bg: 'bg-primary/10' },
        { label: 'Today\'s Orders', value: todayOrders.toString(), icon: <ShoppingCart className="w-6 h-6" />, color: 'text-indigo-500', bg: 'bg-indigo-500/10' },
        { label: 'Low Stock Items', value: lowStockCount || '0', icon: <AlertCircle className="w-6 h-6" />, color: 'text-warning', bg: 'bg-warning/10', trend: `${lowStockCount} items`, trendUp: false },
    ];

    return (
        <div className="space-y-8 animate-fade-in">
            <div>
                <h1 className="text-3xl font-bold font-display text-foreground">Overview</h1>
                <p className="text-muted-foreground">Welcome back, here's what's happening today.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <div key={i} className="bg-card p-6 rounded-2xl border border-border shadow-sm hover:shadow-md transition-all group">
                        <div className="flex items-start justify-between">
                            <div className={`w-12 h-12 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center transition-transform group-hover:scale-110`}>
                                {stat.icon}
                            </div>
                            {stat.trend && (
                                <div className={`flex items-center gap-1 text-xs font-bold ${stat.trendUp ? 'text-success' : 'text-warning'}`}>
                                    {stat.trendUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                                    {stat.trend}
                                </div>
                            )}
                        </div>
                        <div className="mt-4">
                            <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                            <h3 className="text-2xl font-bold text-foreground mt-1">{stat.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-card rounded-2xl border border-border overflow-hidden">
                    <div className="p-6 border-b border-border flex items-center justify-between">
                        <h3 className="font-bold text-foreground flex items-center gap-2">
                            <ShoppingBag className="w-5 h-5 text-primary" /> Recent Orders
                        </h3>
                        <button className="text-xs font-bold text-primary hover:underline">View All</button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-muted/50 border-b border-border">
                                <tr>
                                    <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">Order ID</th>
                                    <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">Customer</th>
                                    <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider text-right">Total</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {orders.slice(0, 5).map(order => (
                                    <tr key={order.id} className="hover:bg-muted/30 transition-colors">
                                        <td className="px-6 py-4 font-medium text-foreground">#{order.id.toString().padStart(4, '0')}</td>
                                        <td className="px-6 py-4 text-sm text-muted-foreground">{order.customerName || 'POS Order'}</td>
                                        <td className="px-6 py-4">
                                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter ${order.status === 'completed' ? 'bg-success/10 text-success' : 'bg-primary/10 text-primary'}`}>
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm font-bold text-foreground text-right">₦{order.total.toLocaleString()}</td>
                                    </tr>
                                ))}
                                {orders.length === 0 && (
                                    <tr>
                                        <td colSpan={4} className="px-6 py-12 text-center text-muted-foreground italic">No recent orders found</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="bg-card rounded-2xl border border-border overflow-hidden flex flex-col">
                    <div className="p-6 border-b border-border">
                        <h3 className="font-bold text-foreground flex items-center gap-2">
                            <Star className="w-5 h-5 text-primary" /> Popular Items
                        </h3>
                    </div>
                    <div className="flex-1 p-6 space-y-4">
                        {(branchStats?.topItems || []).length > 0 ? (
                            (branchStats.topItems).slice(0, 5).map((item: any, i: number) => (
                                <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                                            {i + 1}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-foreground">{item.name}</p>
                                            <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">{item.count} Sold</p>
                                        </div>
                                    </div>
                                    <p className="text-sm font-black text-primary">₦{parseFloat(item.revenue || 0).toLocaleString()}</p>
                                </div>
                            ))
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center text-muted-foreground opacity-50 py-12">
                                <Star className="w-12 h-12 mb-4" />
                                <p className="text-sm italic">No sales data yet</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>

    );
};

export default BranchDashboard;
