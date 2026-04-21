import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Package, Plus } from 'lucide-react';
import SearchFilter from '@/components/SearchFilter';
import Pagination from '@/components/Pagination';
import usePagination from '@/hooks/usePagination';
import AddInventoryItemModal from '@/components/modals/AddInventoryItemModal';


const InventoryPage = () => {
    const { user, inventory, addInventoryItem, updateInventoryItem, deleteInventoryItem } = useApp();
    const [inventorySearch, setInventorySearch] = useState('');
    const [inventoryPage, setInventoryPage] = useState(1);
    const [inventoryModalOpen, setInventoryModalOpen] = useState(false);

    const filteredInventory = inventory.filter(i =>
        i.name.toLowerCase().includes(inventorySearch.toLowerCase())
    );

    const inventoryPag = usePagination(filteredInventory, 10);



    return (
        <>
            <div className="space-y-6 animate-fade-in">
                <div className="flex items-center justify-between flex-wrap gap-4">
                    <div>
                        <h1 className="text-2xl font-bold font-display text-foreground">Inventory</h1>
                        <p className="text-muted-foreground">{filteredInventory.length} items tracked</p>
                    </div>
                    <button
                        onClick={() => setInventoryModalOpen(true)}
                        className="px-4 py-2 rounded-xl gradient-warm text-primary-foreground text-sm font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity"
                    >
                        <Plus className="w-4 h-4" /> Add Item
                    </button>
                </div>

                <SearchFilter placeholder="Search inventory..." onSearch={v => { setInventorySearch(v); setInventoryPage(1); }} />

                <div className="bg-card rounded-2xl border border-border overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-border bg-muted/30">
                                    <th className="px-6 py-4 text-xs font-black text-muted-foreground uppercase tracking-widest">Stock Identity</th>
                                    <th className="px-6 py-4 text-xs font-black text-muted-foreground uppercase tracking-widest">Inventory Level</th>
                                    <th className="px-6 py-4 text-xs font-black text-muted-foreground uppercase tracking-widest">Supply Source</th>
                                    <th className="px-6 py-4 text-xs font-black text-muted-foreground uppercase tracking-widest">Availability</th>
                                    <th className="px-6 py-4 text-xs font-black text-muted-foreground uppercase tracking-widest text-right">Adjustment</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {inventoryPag.getPageItems(inventoryPage).map(item => (
                                    <tr key={item.id} className="hover:bg-muted/30 transition-colors group">
                                        <td className="px-6 py-5">
                                            <div className="font-bold text-foreground group-hover:text-primary transition-colors">{item.name}</div>
                                        </td>
                                        <td className="px-6 py-5 font-black text-sm tracking-tight">{item.quantity} {item.unit}</td>
                                        <td className="px-6 py-5">
                                            <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{item.supplier_name || 'Global Pool'}</div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <span className={`text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest border ${item.status === 'in_stock' ? 'bg-success/5 text-success border-success/20' :
                                                item.status === 'low_stock' ? 'bg-warning/5 text-warning border-warning/20' :
                                                    'bg-destructive/5 text-destructive border-destructive/20'
                                                }`}>
                                                {item.status.replace('_', ' ')}
                                            </span>
                                        </td>
                                        <td className="px-6 py-5 text-right">
                                            <div className="flex justify-end gap-1.5">
                                                <button
                                                    onClick={() => updateInventoryItem(item.id, { quantity: Number(item.quantity) + 1 })}
                                                    className="w-8 h-8 rounded-lg bg-muted text-foreground flex items-center justify-center hover:text-primary hover:bg-muted/80 transition-all font-black"
                                                >+</button>
                                                <button
                                                    onClick={() => updateInventoryItem(item.id, { quantity: Math.max(0, Number(item.quantity) - 1) })}
                                                    className="w-8 h-8 rounded-lg bg-muted text-foreground flex items-center justify-center hover:text-destructive hover:bg-muted/80 transition-all font-black"
                                                >-</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {filteredInventory.length === 0 && (
                                    <tr>
                                        <td colSpan={4} className="px-6 py-12 text-center text-muted-foreground italic">No inventory items found</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                    <Pagination
                        currentPage={inventoryPage}
                        totalPages={inventoryPag.totalPages}
                        onPageChange={setInventoryPage}
                        totalItems={inventoryPag.totalItems}
                        limit={inventoryPag.itemsPerPage}
                    />
                </div>
            </div>

            <AddInventoryItemModal
                isOpen={inventoryModalOpen}
                onClose={() => setInventoryModalOpen(false)}
                onAdd={addInventoryItem}
            />
        </>
    );
};

export default InventoryPage;
