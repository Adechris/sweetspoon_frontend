import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Tag, Plus, Trash2, Edit } from 'lucide-react';
import SearchFilter from '@/components/SearchFilter';

const SuperCategoriesPage = () => {
    const { categories, addCategory, updateCategory, deleteCategory } = useApp();
    const [search, setSearch] = useState('');
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState<any>(null);

    // Form states
    const [name, setName] = useState('');
    const [icon, setIcon] = useState('🍽️');

    const filtered = categories.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));

    const handleAdd = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;
        await addCategory({ name: name.trim(), icon });
        setName(''); setIcon('🍽️'); setIsAddModalOpen(false);
    };

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim() || !editingCategory) return;
        await updateCategory(editingCategory.id, { name: name.trim(), icon });
        setEditingCategory(null);
    };

    return (
        <>
            <div className="space-y-6 animate-fade-in">
                <div className="flex items-center justify-between flex-wrap gap-4">
                    <div>
                        <h1 className="text-2xl font-bold font-display text-foreground">Menu Categories</h1>
                        <p className="text-muted-foreground">Manage global categories used across all branches.</p>
                    </div>
                    <button
                        onClick={() => {
                            setName(''); setIcon('🍽️');
                            setIsAddModalOpen(true);
                        }}
                        className="px-4 py-2 rounded-xl gradient-warm text-primary-foreground text-sm font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity"
                    >
                        <Plus className="w-4 h-4" /> Add Category
                    </button>
                </div>

                <SearchFilter placeholder="Search categories..." onSearch={setSearch} />

                <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-border bg-muted/30">
                                    <th className="px-6 py-4 text-xs font-black text-muted-foreground uppercase tracking-widest w-20">Visual</th>
                                    <th className="px-6 py-4 text-xs font-black text-muted-foreground uppercase tracking-widest">Category Identifier</th>
                                    <th className="px-6 py-4 text-xs font-black text-muted-foreground uppercase tracking-widest text-right">Management</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {filtered.map(cat => (
                                    <tr key={cat.id} className="hover:bg-muted/30 transition-colors group">
                                        <td className="px-6 py-5">
                                            <div className="text-3xl filter drop-shadow-sm group-hover:scale-110 transition-transform duration-300">
                                                {cat.icon}
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 font-bold text-foreground">
                                            {cat.name}
                                        </td>
                                        <td className="px-6 py-5 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => {
                                                        setName(cat.name);
                                                        setIcon(cat.icon);
                                                        setEditingCategory(cat);
                                                    }}
                                                    className="w-8 h-8 rounded-lg bg-muted text-foreground flex items-center justify-center hover:text-primary transition-colors"
                                                    title="Modify Identity"
                                                >
                                                    <Edit className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => {
                                                        if (window.confirm('Terminate category? Sub-items will be uncategorized.')) {
                                                            deleteCategory(cat.id);
                                                        }
                                                    }}
                                                    className="w-8 h-8 rounded-lg bg-destructive/5 text-destructive flex items-center justify-center hover:bg-destructive/10 transition-colors"
                                                    title="Decommission Category"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {filtered.length === 0 && (
                        <div className="py-20 flex flex-col items-center justify-center text-center">
                            <Tag className="w-12 h-12 text-muted-foreground/30 mb-4" />
                            <h3 className="text-lg font-bold text-foreground">No menu classifications</h3>
                            <p className="text-muted-foreground max-w-xs mt-1">Start by adding global categories that will be used across all restaurant branches.</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Add Category Modal */}
            {isAddModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-foreground/40" onClick={() => setIsAddModalOpen(false)} />
                    <div className="relative bg-card rounded-2xl border border-border p-6 shadow-elevated w-full max-w-sm animate-scale-in">
                        <h2 className="text-xl font-bold mb-4">Add New Category</h2>
                        <form onSubmit={handleAdd} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1.5">Category Name</label>
                                <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Desserts" required
                                    className="w-full px-4 py-2 rounded-xl border border-input bg-background" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1.5">Icon (Emoji)</label>
                                <input type="text" value={icon} onChange={e => setIcon(e.target.value)} placeholder="🧁"
                                    className="w-full px-4 py-2 rounded-xl border border-input bg-background" />
                            </div>
                            <div className="flex gap-3 pt-2">
                                <button type="button" onClick={() => setIsAddModalOpen(false)} className="flex-1 py-2 text-foreground">Cancel</button>
                                <button type="submit" className="flex-1 py-2 rounded-xl gradient-warm text-primary-foreground font-semibold">Save</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Edit Category Modal */}
            {editingCategory && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-foreground/40" onClick={() => setEditingCategory(null)} />
                    <div className="relative bg-card rounded-2xl border border-border p-6 shadow-elevated w-full max-w-sm animate-scale-in">
                        <h2 className="text-xl font-bold mb-4">Edit Category</h2>
                        <form onSubmit={handleUpdate} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1.5">Category Name</label>
                                <input type="text" value={name} onChange={e => setName(e.target.value)} required
                                    className="w-full px-4 py-2 rounded-xl border border-input bg-background" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1.5">Icon (Emoji)</label>
                                <input type="text" value={icon} onChange={e => setIcon(e.target.value)}
                                    className="w-full px-4 py-2 rounded-xl border border-input bg-background" />
                            </div>
                            <div className="flex gap-3 pt-2">
                                <button type="button" onClick={() => setEditingCategory(null)} className="flex-1 py-2 text-foreground">Cancel</button>
                                <button type="submit" className="flex-1 py-2 rounded-xl gradient-warm text-primary-foreground font-semibold">Update</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
};

export default SuperCategoriesPage;
