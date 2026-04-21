import { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { BarChart3, TrendingUp, DollarSign, Clock, Calendar, BarChart, Wallet } from 'lucide-react';
import { Bar, BarChart as RechartsBarChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell, PieChart, Pie, Sector, ResponsiveContainer as RechartsResponsiveContainer } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import DateFilter, { FilterPeriod } from '@/components/DateFilter';
import Pagination from '@/components/Pagination';


const ReportsPage = () => {
    const { user, getStats } = useApp();
    const [branchStats, setBranchStats] = useState<any>(null);
    const [activeFilters, setActiveFilters] = useState<any>({ period: 'month' });
    const [topItemsPage, setTopItemsPage] = useState(1);

    useEffect(() => {
        getStats(activeFilters.period, activeFilters.startDate, activeFilters.endDate, topItemsPage, 10)
            .then(data => setBranchStats(data))
            .catch(err => console.error('Failed to fetch stats:', err));
    }, [activeFilters, topItemsPage]);

    const handleFilterChange = (period: FilterPeriod, start?: string, end?: string) => {
        const filters: any = { period };
        if (period === 'custom' && start && end) {
            filters.startDate = start;
            filters.endDate = end;
        }
        setActiveFilters(filters);
    };

    return (
        <>
            <div className="space-y-8 animate-fade-in">
                <div className="flex items-center justify-between flex-wrap gap-4">
                    <div>
                        <h1 className="text-3xl font-bold font-display text-foreground">Sales Reports</h1>
                        <p className="text-muted-foreground">In-depth analytics for your performance.</p>
                    </div>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <DateFilter onFilterChange={handleFilterChange} defaultPeriod="month" />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-card p-6 rounded-2xl border border-border">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-10 h-10 rounded-xl bg-success/10 text-success flex items-center justify-center">
                                <DollarSign className="w-6 h-6" />
                            </div>
                            <h3 className="text-sm font-medium text-muted-foreground">Revenue ({activeFilters.period})</h3>
                        </div>
                        <h2 className="text-3xl font-black text-foreground">₦{branchStats?.stats?.revenue?.toLocaleString() || '0'}</h2>
                        <p className="text-xs text-success font-bold mt-2 flex items-center gap-1">
                            <TrendingUp className="w-3 h-3" /> Sales yield
                        </p>
                    </div>

                    <div className="bg-card p-6 rounded-2xl border border-border">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-10 h-10 rounded-xl bg-destructive/10 text-destructive flex items-center justify-center">
                                <Wallet className="w-6 h-6" />
                            </div>
                            <h3 className="text-sm font-medium text-muted-foreground">Expenses ({activeFilters.period})</h3>
                        </div>
                        <h2 className="text-3xl font-black text-foreground">₦{branchStats?.stats?.expenses?.toLocaleString() || '0'}</h2>
                        <p className="text-xs text-destructive font-bold mt-2">Operational costs</p>
                    </div>

                    <div className="bg-card p-6 rounded-2xl border border-border">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center">
                                <TrendingUp className="w-6 h-6" />
                            </div>
                            <h3 className="text-sm font-medium text-muted-foreground">Net Profit ({activeFilters.period})</h3>
                        </div>
                        <h2 className="text-3xl font-black text-foreground">₦{((branchStats?.stats?.revenue || 0) - (branchStats?.stats?.expenses || 0)).toLocaleString()}</h2>
                        <p className="text-xs text-indigo-500 font-bold mt-2">Earnings after costs</p>
                    </div>

                    <div className="bg-card p-6 rounded-2xl border border-border">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                                <BarChart3 className="w-6 h-6" />
                            </div>
                            <h3 className="text-sm font-medium text-muted-foreground">Total Orders ({activeFilters.period})</h3>
                        </div>
                        <h2 className="text-3xl font-black text-foreground">{branchStats?.stats?.orderCount || '0'}</h2>
                        <p className="text-xs text-muted-foreground font-bold mt-2 italic">Processed orders</p>
                    </div>
                </div>

                <div className="bg-card rounded-3xl border border-border overflow-hidden shadow-premium">
                    <div className="p-6 border-b border-border flex items-center justify-between">
                        <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
                            <TrendingUp className="w-5 h-5 text-success" /> Top Selling Items
                        </h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-muted/50 border-b border-border">
                                <tr>
                                    <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">Item</th>
                                    <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider text-center">Orders</th>
                                    <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider text-right">Revenue</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {branchStats?.topItems?.length > 0 ? branchStats.topItems.map((item: any, i: number) => (
                                    <tr key={i} className="hover:bg-muted/30 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
                                                    {i + 1}
                                                </div>
                                                <span className="font-bold text-foreground">{item.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-center text-sm font-medium text-muted-foreground">
                                            {item.count} units
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <span className="font-black text-primary">₦{item.revenue.toLocaleString()}</span>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan={3} className="px-6 py-12 text-center text-muted-foreground italic">No sales data found</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                    {branchStats?.topItemsPagination && (
                        <Pagination
                            currentPage={topItemsPage}
                            totalPages={branchStats.topItemsPagination.pages}
                            onPageChange={setTopItemsPage}
                            totalItems={branchStats.topItemsPagination.total}
                            limit={branchStats.topItemsPagination.limit}
                        />
                    )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="bg-card rounded-3xl border border-border p-6 flex flex-col">
                        <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                            <TrendingUp className="w-5 h-5 text-primary" /> Revenue Trend (Last 7 Days)
                        </h3>
                        {branchStats?.dailyRevenue?.length > 0 ? (
                            <div className="flex-1 min-h-[300px]">
                                <ChartContainer config={{
                                    revenue: { label: "Revenue", color: "hsl(var(--primary))" }
                                }}>
                                    <RechartsBarChart data={branchStats.dailyRevenue.map((d: any) => ({
                                        ...d,
                                        displayDate: new Date(d.date).toLocaleDateString('en-US', { weekday: 'short' })
                                    }))}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                                        <XAxis
                                            dataKey="displayDate"
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                                        />
                                        <YAxis
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                                            tickFormatter={(value) => `₦${(value / 1000).toFixed(0)}k`}
                                        />
                                        <ChartTooltip content={<ChartTooltipContent />} />
                                        <Bar
                                            dataKey="revenue"
                                            fill="var(--color-revenue)"
                                            radius={[6, 6, 0, 0]}
                                            barSize={32}
                                        />
                                    </RechartsBarChart>
                                </ChartContainer>
                            </div>
                        ) : (
                            <div className="flex-1 flex flex-col items-center justify-center py-10 opacity-50">
                                <BarChart className="w-12 h-12 mb-4" />
                                <p className="italic">Not enough data for chart</p>
                            </div>
                        )}
                    </div>

                    <div className="bg-card rounded-3xl border border-border p-6 flex flex-col">
                        <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                            <TrendingUp className="w-5 h-5 text-indigo-500" /> Profit Efficiency
                        </h3>
                        {branchStats?.stats?.revenue > 0 ? (
                            <div className="flex-1 min-h-[300px] flex items-center justify-center relative">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={[
                                                { name: 'Net Profit', value: Math.max(0, (branchStats.stats.revenue - branchStats.stats.expenses)), color: '#6366f1' },
                                                { name: 'Expenses', value: branchStats.stats.expenses, color: '#ef4444' }
                                            ]}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={80}
                                            outerRadius={120}
                                            paddingAngle={5}
                                            dataKey="value"
                                        >
                                            <Cell fill="#6366f1" />
                                            <Cell fill="#ef4444" />
                                        </Pie>
                                        <ChartTooltip />
                                    </PieChart>
                                </ResponsiveContainer>
                                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                    <p className="text-xs font-black text-muted-foreground uppercase tracking-[0.2em]">Efficiency</p>
                                    <p className="text-4xl font-black text-foreground">
                                        {Math.round(((branchStats.stats.revenue - branchStats.stats.expenses) / branchStats.stats.revenue) * 100)}%
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <div className="flex-1 flex flex-col items-center justify-center py-10 opacity-50">
                                <TrendingUp className="w-12 h-12 mb-4" />
                                <p className="italic">No data to calculate efficiency</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default ReportsPage;
