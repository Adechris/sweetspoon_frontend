import { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { Wallet, Plus, Trash2, Edit, TrendingDown } from 'lucide-react';
import SearchFilter from '@/components/SearchFilter';
import Pagination from '@/components/Pagination';
import usePagination from '@/hooks/usePagination';
import { toast } from 'sonner';
import DateFilter, { FilterPeriod } from '@/components/DateFilter';

const categories = ['Rent', 'Salaries', 'Utilities', 'Maintenance', 'Marketing', 'Supplies', 'Other'];

const Expenses = () => {
    const { user, expenses, addExpense, updateExpense, deleteExpense, fetchExpenses, pagination } = useApp();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingExpense, setEditingExpense] = useState<any>(null);
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [currentFilters, setCurrentFilters] = useState<any>({ period: 'month' });

    useEffect(() => {
        fetchExpenses(page, 10, currentFilters);
    }, [currentFilters, page, fetchExpenses]);

    const handleFilterChange = (period: FilterPeriod, start?: string, end?: string) => {
        const filters: any = { period };
        if (period === 'custom' && start && end) {
            filters.startDate = start;
            filters.endDate = end;
        }
        setCurrentFilters(filters);
    };

    // Form state
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState('Other');
    const [description, setDescription] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

    const filteredExpenses = expenses.filter(e =>
        e.description.toLowerCase().includes(search.toLowerCase()) ||
        e.category.toLowerCase().includes(search.toLowerCase())
    );

    const expensePag = pagination.expenses;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!amount || !category || !date) return;


        const data = {
            amount: parseFloat(amount),
            category,
            description,
            expense_date: date,
        };

        setLoading(true);
        try {
            if (editingExpense) {
                await updateExpense(editingExpense.id, data);
            } else {
                await addExpense(data);
            }
            closeModal();
        } catch (err: any) {
            console.error(err);
            toast.error(err.message || 'Failed to record expense. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const openEdit = (expense: any) => {
        setEditingExpense(expense);
        setAmount(expense.amount.toString());
        setCategory(expense.category);
        setDescription(expense.description);
        setDate(expense.expense_date.split('T')[0]);

        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingExpense(null);
        setAmount('');
        setCategory('Other');
        setDescription('');
        setDate(new Date().toISOString().split('T')[0]);
    };

    const totalExpenses = filteredExpenses.reduce((sum, e) => sum + parseFloat(e.amount), 0);

    return (
        <>
            <div className="space-y-6 animate-fade-in">
                <div className="flex items-center justify-between flex-wrap gap-4">
                    <div>
                        <h1 className="text-2xl font-bold font-display text-foreground">Expenses Management</h1>
                        <p className="text-muted-foreground">
                            Record and manage your daily operating costs.
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="bg-destructive/10 px-4 py-2 rounded-xl border border-destructive/20 hidden sm:block">
                            <p className="text-[10px] uppercase font-black text-destructive tracking-widest leading-tight">Total for Period</p>
                            <p className="text-lg font-black text-destructive leading-tight">₦{totalExpenses.toLocaleString()}</p>
                        </div>
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="px-4 py-2 rounded-xl gradient-warm text-primary-foreground text-sm font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity shadow-elevated"
                        >
                            <Plus className="w-4 h-4" /> Record Expense
                        </button>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <DateFilter onFilterChange={handleFilterChange} defaultPeriod="month" />
                    <div className="w-full md:max-w-md">
                        <SearchFilter placeholder="Search by description or category..." onSearch={setSearch} />
                    </div>
                </div>

                <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-premium">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-muted/50 border-b border-border">
                                <tr>
                                    <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">Date</th>
                                    <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">Category</th>
                                    <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">Description</th>
                                    <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">Amount</th>
                                    <th className="px-6 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {filteredExpenses.map(expense => (
                                    <tr key={expense.id} className="hover:bg-muted/30 transition-colors group">
                                        <td className="px-6 py-4 text-sm font-medium">
                                            {new Date(expense.expense_date).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter bg-muted text-muted-foreground">
                                                {expense.category}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-muted-foreground max-w-xs truncate">
                                            {expense.description}
                                        </td>
                                        <td className="px-6 py-4 font-black text-destructive">
                                            ₦{parseFloat(expense.amount).toLocaleString()}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={() => openEdit(expense)}
                                                    className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                                                >
                                                    <Edit className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => {
                                                        if (window.confirm('Delete this expense?')) deleteExpense(expense.id);
                                                    }}
                                                    className="p-1.5 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-all"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {filteredExpenses.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-12 text-center text-muted-foreground italic">
                                            No expenses recorded for this selection.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                    <Pagination
                        currentPage={page}
                        totalPages={expensePag.pages}
                        onPageChange={setPage}
                        totalItems={expensePag.total}
                        limit={expensePag.limit}
                    />
                </div>
            </div>

            {/* Expense Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" onClick={closeModal} />
                    <div className="relative bg-card rounded-2xl border border-border shadow-elevated w-full max-w-md animate-scale-in">
                        <div className="flex items-center justify-between p-5 border-b border-border">
                            <div className="flex items-center gap-2">
                                <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center text-destructive">
                                    <TrendingDown className="w-5 h-5" />
                                </div>
                                <h2 className="font-display font-bold text-foreground text-lg">{editingExpense ? 'Edit Expense' : 'Record Expense'}</h2>
                            </div>
                            <button onClick={closeModal} className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors">
                                <Plus className="w-4 h-4 text-foreground rotate-45" />
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-5 space-y-4">

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-foreground mb-1.5">Amount (₦)</label>
                                    <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0.00" required
                                        className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-foreground mb-1.5">Category</label>
                                    <select value={category} onChange={e => setCategory(e.target.value)}
                                        className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all">
                                        {categories.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-foreground mb-1.5">Date</label>
                                <input type="date" value={date} onChange={e => setDate(e.target.value)} required
                                    className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-foreground mb-1.5">Description</label>
                                <textarea
                                    value={description}
                                    onChange={e => setDescription(e.target.value)}
                                    placeholder="What was this for?"
                                    rows={3}
                                    className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all resize-none"
                                />
                            </div>
                            <div className="flex gap-3 pt-2">
                                <button type="button" onClick={closeModal} className="flex-1 py-2.5 rounded-xl border border-border text-foreground font-medium hover:bg-muted transition-colors" disabled={loading}>
                                    Cancel
                                </button>
                                <button type="submit" disabled={loading} className="flex-1 py-2.5 rounded-xl bg-destructive text-destructive-foreground font-semibold hover:opacity-90 transition-opacity shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                                    {loading ? (
                                        <>
                                            <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                                            Processing...
                                        </>
                                    ) : (
                                        editingExpense ? 'Update' : 'Confirm Entry'
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
};

export default Expenses;
