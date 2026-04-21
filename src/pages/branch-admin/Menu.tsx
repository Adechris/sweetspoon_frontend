import { useState } from 'react';
import { toast } from 'sonner';
import { useApp } from '@/context/AppContext';
import { UtensilsCrossed, Plus, Trash2, Edit } from 'lucide-react';
import SearchFilter from '@/components/SearchFilter';
import Pagination from '@/components/Pagination';
import usePagination from '@/hooks/usePagination';
import AddMenuItemModal from '@/components/modals/AddMenuItemModal';
import EditMenuItemModal from '@/components/modals/EditMenuItemModal';


const MenuPage = () => {
    const { user, products, categories, addProduct, updateProduct, deleteProduct, branches } = useApp();
    const [search, setSearch] = useState('');
    const [menuPage, setMenuPage] = useState(1);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<any>(null);

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase())
    );

    const menuPag = usePagination(filteredProducts, 8);



    return (
        <>
            <div className="space-y-6 animate-fade-in">
                <div className="flex items-center justify-between flex-wrap gap-4">
                    <div>
                        <h1 className="text-2xl font-bold font-display text-foreground">Menu Items</h1>
                        <p className="text-muted-foreground">Manage your menu and availability.</p>
                    </div>
                    <button
                        onClick={() => setIsAddModalOpen(true)}
                        className="px-4 py-2 rounded-xl gradient-warm text-primary-foreground text-sm font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity"
                    >
                        <Plus className="w-4 h-4" /> Add Item
                    </button>
                </div>

                <SearchFilter placeholder="Search dishes..." onSearch={setSearch} />

                <div className="bg-card rounded-2xl border border-border overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-border bg-muted/30">
                                    <th className="px-6 py-4 text-xs font-black text-muted-foreground uppercase tracking-widest">Product Identity</th>
                                    <th className="px-6 py-4 text-xs font-black text-muted-foreground uppercase tracking-widest">Classification</th>
                                    <th className="px-6 py-4 text-xs font-black text-muted-foreground uppercase tracking-widest">Market Value</th>
                                    <th className="px-6 py-4 text-xs font-black text-muted-foreground uppercase tracking-widest">Inventory Status</th>
                                    <th className="px-6 py-4 text-xs font-black text-muted-foreground uppercase tracking-widest text-right">Operations</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {menuPag.getPageItems(menuPage).map(product => (
                                    <tr key={product.id} className="hover:bg-muted/30 transition-colors group">
                                        <td className="px-6 py-5">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-xl bg-muted overflow-hidden flex-shrink-0 group-hover:scale-105 transition-transform shadow-sm border border-border">
                                                    {product.image ? (
                                                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                                                    ) : (
                                                        <div className="w-full h-full flex items-center justify-center text-muted-foreground/40">
                                                            <UtensilsCrossed className="w-6 h-6" />
                                                        </div>
                                                    )}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-foreground group-hover:text-primary transition-colors">{product.name}</p>
                                                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest line-clamp-1">{product.description || 'No description provided'}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                                                {categories.find(c => String(c.id) === String(product.categoryId || product.category_id))?.name || 'Legacy / Global'}
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 font-black text-foreground">₦{product.price.toLocaleString()}</td>
                                        <td className="px-6 py-5">
                                            <button
                                                onClick={() => updateProduct(product.id, { available: !product.available })}
                                                className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest transition-all border ${product.available
                                                    ? 'bg-success/5 text-success border-success/20 hover:bg-success/10'
                                                    : 'bg-muted text-muted-foreground border-border hover:bg-muted/80'
                                                    }`}
                                            >
                                                {product.available ? 'In Service' : 'Out of Stock'}
                                            </button>
                                        </td>
                                        <td className="px-6 py-5 text-right">
                                            <div className="flex items-center justify-end gap-2">

                                                <button
                                                    onClick={() => setEditingProduct(product)}
                                                    className="w-8 h-8 rounded-lg bg-muted text-foreground flex items-center justify-center hover:text-foreground transition-all"
                                                    title="Modify Identity"
                                                >
                                                    <Edit className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => {
                                                        if (window.confirm(`Terminate product "${product.name}"?`)) {
                                                            deleteProduct(product.id);
                                                        }
                                                    }}
                                                    className="w-8 h-8 rounded-lg bg-destructive/5 text-destructive flex items-center justify-center hover:bg-destructive/10 transition-all"
                                                    title="Decommission Product"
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
                    <Pagination
                        currentPage={menuPage}
                        totalPages={menuPag.totalPages}
                        onPageChange={setMenuPage}
                        totalItems={menuPag.totalItems}
                        limit={menuPag.itemsPerPage}
                    />
                </div>
            </div>

            <AddMenuItemModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                onAdd={addProduct}
            />

            <EditMenuItemModal
                isOpen={!!editingProduct}
                onClose={() => setEditingProduct(null)}
                product={editingProduct}
                onUpdate={updateProduct}
            />

        </>
    );
};

export default MenuPage;
