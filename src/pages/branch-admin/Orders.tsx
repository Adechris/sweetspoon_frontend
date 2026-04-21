import { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { ShoppingCart, Printer, BarChart3, TrendingUp, DollarSign, Clock, Calendar, BarChart } from 'lucide-react';
import SearchFilter from '@/components/SearchFilter';
import Pagination from '@/components/Pagination';
import usePagination from '@/hooks/usePagination';
import { toast } from 'sonner';
import DateFilter, { FilterPeriod } from '@/components/DateFilter';
import ReceiptModal from '@/components/modals/ReceiptModal';
import { Bar, BarChart as RechartsBarChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';

const OrdersPage = () => {
    const { user, orders, updateOrderStatus, fetchOrders, pagination } = useApp();
    const [orderSearch, setOrderSearch] = useState('');
    const [orderStatusFilter, setOrderStatusFilter] = useState('all');
    const [orderPage, setOrderPage] = useState(1);
    const [selectedOrder, setSelectedOrder] = useState<any>(null);
    const [isReceiptOpen, setIsReceiptOpen] = useState(false);
    const [currentFilters, setCurrentFilters] = useState<any>({ period: 'month' });

    useEffect(() => {
        const filters: any = { ...currentFilters };
        if (orderStatusFilter !== 'all') {
            filters.status = orderStatusFilter;
        }
        fetchOrders(orderPage, 10, filters);
    }, [currentFilters, orderStatusFilter, orderPage, fetchOrders]);

    const handleFilterChange = (period: FilterPeriod, start?: string, end?: string) => {
        const filters: any = { period };
        if (period === 'custom' && start && end) {
            filters.startDate = start;
            filters.endDate = end;
        }
        setCurrentFilters(filters);
        setOrderPage(1);
    };



    const filteredOrders = orders.filter(o => {
        const matchSearch = (o.customerName?.toLowerCase().includes(orderSearch.toLowerCase()) ||
            o.id.toString().includes(orderSearch));
        return matchSearch;
    });

    const orderPag = pagination.orders;


    return (
        <>
            <div className="space-y-6 animate-fade-in">
                <div className="flex items-center justify-between flex-wrap gap-4">
                    <div>
                        <h1 className="text-2xl font-bold font-display text-foreground">Orders</h1>
                        <p className="text-muted-foreground">{filteredOrders.length} total orders</p>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <DateFilter onFilterChange={handleFilterChange} defaultPeriod="month" />
                    <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                        <div className="flex-1 md:w-64">
                            <SearchFilter placeholder="Search ID or Name..." onSearch={v => { setOrderSearch(v); setOrderPage(1); }} />
                        </div>
                        <select
                            value={orderStatusFilter}
                            onChange={e => { setOrderStatusFilter(e.target.value); setOrderPage(1); }}
                            className="px-4 py-2 rounded-xl border border-input bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                        >
                            <option value="all">All Statuses</option>
                            <option value="pending">Pending</option>
                            <option value="preparing">Preparing</option>
                            <option value="ready">Ready</option>
                            <option value="served">Served</option>
                            <option value="completed">Completed</option>
                        </select>
                    </div>
                </div>

                <div className="bg-card rounded-2xl border border-border overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-border bg-muted/30">
                                    <th className="px-6 py-4 text-xs font-black text-muted-foreground uppercase tracking-widest w-24">Order ID</th>
                                    <th className="px-6 py-4 text-xs font-black text-muted-foreground uppercase tracking-widest">Customer Context</th>
                                    <th className="px-6 py-4 text-xs font-black text-muted-foreground uppercase tracking-widest">Quantity</th>
                                    <th className="px-6 py-4 text-xs font-black text-muted-foreground uppercase tracking-widest">Financial Yield</th>
                                    <th className="px-6 py-4 text-xs font-black text-muted-foreground uppercase tracking-widest">Lifecycle</th>
                                    <th className="px-6 py-4 text-xs font-black text-muted-foreground uppercase tracking-widest text-right">Operations</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {filteredOrders.map(order => (
                                    <tr key={order.id} className="hover:bg-muted/30 transition-colors group">
                                        <td className="px-6 py-5">
                                            <div className="flex items-center gap-2">
                                                <div className="w-2 h-2 rounded-full bg-primary/40" />
                                                <span className="font-black text-foreground tabular-nums">#{order.id.toString().padStart(4, '0')}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <p className="font-bold text-foreground group-hover:text-primary transition-colors">{order.customerName || 'Direct Walk-in'}</p>
                                            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mt-0.5">ORDER TYPE: {order.delivery_status || 'POS'}</p>
                                        </td>
                                        <td className="px-6 py-5">
                                            <span className="text-xs font-bold text-muted-foreground">{order.items.length} units ordered</span>
                                        </td>
                                        <td className="px-6 py-5 font-black text-foreground">₦{order.total.toLocaleString()}</td>
                                        <td className="px-6 py-5">
                                            <span className={`text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest border transition-all ${order.status === 'completed' ? 'bg-success/5 text-success border-success/20' :
                                                order.status === 'pending' ? 'bg-primary/5 text-primary border-primary/20 animate-pulse' :
                                                    order.status === 'cancelled' ? 'bg-destructive/5 text-destructive border-destructive/20' :
                                                        'bg-warning/5 text-warning border-warning/20'
                                                }`}>
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-5 text-right flex items-center justify-end gap-3">
                                            <button
                                                onClick={() => { setSelectedOrder(order); setIsReceiptOpen(true); }}
                                                className="w-10 h-10 rounded-lg bg-muted text-foreground flex items-center justify-center hover:text-primary transition-all border border-border"
                                                title="Generate Receipt"
                                            >
                                                <Printer className="w-4 h-4" />
                                            </button>
                                            <select
                                                className="text-[10px] font-black uppercase tracking-widest border border-border rounded-lg px-3 py-2 bg-card focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
                                                value={order.status}
                                                onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                                            >
                                                <option value="pending">Pending</option>
                                                <option value="preparing">Preparing</option>
                                                <option value="ready">Ready</option>
                                                <option value="served">Served</option>
                                                <option value="completed">Completed</option>
                                                <option value="cancelled">Cancelled</option>
                                            </select>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <Pagination
                        currentPage={orderPage}
                        totalPages={orderPag.pages}
                        onPageChange={setOrderPage}
                        totalItems={orderPag.total}
                        limit={orderPag.limit}
                    />
                </div>
            </div>

            {selectedOrder && (
                <ReceiptModal
                    isOpen={isReceiptOpen}
                    onClose={() => setIsReceiptOpen(false)}
                    order={selectedOrder}
                />
            )}
        </>
    );
};

export default OrdersPage;
