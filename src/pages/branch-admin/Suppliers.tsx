import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Users, Plus, Phone, Mail, MapPin, Search, Edit2, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

const SuppliersPage = () => {
    const { suppliers, addSupplier, updateSupplier, deleteSupplier } = useApp();
    const [search, setSearch] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingSupplier, setEditingSupplier] = useState<any>(null);

    // Form states
    const [name, setName] = useState('');
    const [contactName, setContactName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState('');

    const filtered = suppliers.filter(s =>
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.contact_name?.toLowerCase().includes(search.toLowerCase())
    );

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const data = {
            name,
            contact_name: contactName,
            email,
            phone,
            address,
        };

        try {
            if (editingSupplier) {
                await updateSupplier(editingSupplier.id, data);
            } else {
                await addSupplier(data);
            }
            resetForm();
        } catch (err) {
            toast.error('Failed to save supplier');
        }
    };

    const handleEdit = (s: any) => {
        setEditingSupplier(s);
        setName(s.name);
        setContactName(s.contact_name || '');
        setEmail(s.email || '');
        setPhone(s.phone || '');
        setAddress(s.address || '');
        setIsModalOpen(true);
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this supplier?')) {
            await deleteSupplier(id);
        }
    };

    const resetForm = () => {
        setName(''); setContactName(''); setEmail(''); setPhone(''); setAddress('');
        setEditingSupplier(null); setIsModalOpen(false);
    };

    return (
        <>
            <div className="space-y-6 animate-fade-in">
                <div className="flex items-center justify-between flex-wrap gap-4">
                    <div>
                        <h1 className="text-2xl font-bold font-display text-foreground">Suppliers</h1>
                        <p className="text-muted-foreground">Manage your ingredient vendors and contact details.</p>
                    </div>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="px-4 py-2 rounded-xl gradient-warm text-primary-foreground text-sm font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity"
                    >
                        <Plus className="w-4 h-4" /> Add Supplier
                    </button>
                </div>

                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search suppliers..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                </div>

                <div className="bg-card rounded-2xl border border-border overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-border bg-muted/30">
                                    <th className="px-6 py-4 text-xs font-black text-muted-foreground uppercase tracking-widest">Supplier Entity</th>
                                    <th className="px-6 py-4 text-xs font-black text-muted-foreground uppercase tracking-widest">Communication Channel</th>
                                    <th className="px-6 py-4 text-xs font-black text-muted-foreground uppercase tracking-widest">Logistic Point</th>
                                    <th className="px-6 py-4 text-xs font-black text-muted-foreground uppercase tracking-widest text-right">Management</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {filtered.map(s => (
                                    <tr key={s.id} className="hover:bg-muted/30 transition-colors group">
                                        <td className="px-6 py-5">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-sm">
                                                    <Users className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <p className="font-bold text-foreground group-hover:text-primary transition-colors">{s.name}</p>
                                                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">{s.contact_name || 'Individual Vendor'}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <div className="space-y-1.5">
                                                {s.phone && (
                                                    <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground">
                                                        <Phone className="w-3 h-3 text-primary" /> {s.phone}
                                                    </div>
                                                )}
                                                {s.email && (
                                                    <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground">
                                                        <Mail className="w-3 h-3 text-primary" /> {s.email}
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground max-w-[200px]">
                                                <MapPin className="w-3.5 h-3.5 flex-shrink-0 text-orange-500" />
                                                <span className="truncate">{s.address || 'Deployment point unmapped'}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => handleEdit(s)}
                                                    className="w-8 h-8 rounded-lg bg-muted text-foreground flex items-center justify-center hover:text-primary transition-all"
                                                    title="Modify Interface"
                                                >
                                                    <Edit2 className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(s.id)}
                                                    className="w-8 h-8 rounded-lg bg-destructive/5 text-destructive flex items-center justify-center hover:bg-destructive/10 transition-all"
                                                    title="Terminate Relationship"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {filtered.length === 0 && (
                                    <tr>
                                        <td colSpan={4} className="px-6 py-12 text-center text-muted-foreground italic">
                                            No suppliers found matching your search.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Add/Edit Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" onClick={resetForm} />
                    <div className="relative bg-card rounded-2xl border border-border p-6 shadow-elevated w-full max-w-md animate-scale-in max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 rounded-2xl gradient-warm flex items-center justify-center text-white shadow-lg">
                                <Users className="w-6 h-6" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold">{editingSupplier ? 'Edit Supplier' : 'Add New Supplier'}</h2>
                                <p className="text-xs text-muted-foreground">Fill in the details below</p>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-semibold mb-1.5">Supplier Name *</label>
                                <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Best Foods Ltd" required
                                    className="w-full px-4 py-2.5 rounded-xl border border-input bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-all" />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold mb-1.5">Contact Person</label>
                                <input type="text" value={contactName} onChange={e => setContactName(e.target.value)} placeholder="e.g. John Doe"
                                    className="w-full px-4 py-2.5 rounded-xl border border-input bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-all" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold mb-1.5">Phone</label>
                                    <input type="text" value={phone} onChange={e => setPhone(e.target.value)} placeholder="080..."
                                        className="w-full px-4 py-2.5 rounded-xl border border-input bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-all" />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold mb-1.5">Email</label>
                                    <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="vendor@info.com"
                                        className="w-full px-4 py-2.5 rounded-xl border border-input bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-all" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold mb-1.5">Address</label>
                                <textarea value={address} onChange={e => setAddress(e.target.value)} placeholder="Physical address" rows={3}
                                    className="w-full px-4 py-2.5 rounded-xl border border-input bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none" />
                            </div>
                            <div className="flex gap-3 pt-4 border-t border-border">
                                <button type="button" onClick={resetForm} className="flex-1 py-3 text-sm font-bold text-foreground hover:bg-muted rounded-xl transition-all">Cancel</button>
                                <button type="submit" className="flex-1 py-3 rounded-xl gradient-warm text-white font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
                                    {editingSupplier ? 'Update Supplier' : 'Save Supplier'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
};

export default SuppliersPage;
