import { useState } from 'react';
import { X, Package } from 'lucide-react';
import { useApp } from '@/context/AppContext';

interface AddInventoryItemModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAdd: (data: { name: string; quantity: number; unit: string; minQuantity: number; supplier_id?: string }) => void;
}

const unitOptions = ['kg', 'liters', 'bags', 'pieces', 'baskets', 'fingers', 'cups', 'bottles', 'cartons'];

const AddInventoryItemModal = ({ isOpen, onClose, onAdd }: AddInventoryItemModalProps) => {
    const { suppliers } = useApp();
    const [name, setName] = useState('');
    const [quantity, setQuantity] = useState('');
    const [unit, setUnit] = useState('kg');
    const [minQuantity, setMinQuantity] = useState('');
    const [supplierId, setSupplierId] = useState('');

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim() || !quantity || !minQuantity) return;
        onAdd({
            name: name.trim(),
            quantity: parseFloat(quantity),
            unit,
            minQuantity: parseFloat(minQuantity),
            supplier_id: supplierId || undefined
        });
        setName(''); setQuantity(''); setUnit('kg'); setMinQuantity(''); setSupplierId('');
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
            <div className="absolute inset-0 bg-foreground/40" />
            <div className="relative bg-card rounded-2xl border border-border shadow-elevated w-full max-w-md animate-scale-in" onClick={e => e.stopPropagation()}>
                <div className="flex items-center justify-between p-5 border-b border-border">
                    <div className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-xl gradient-warm flex items-center justify-center text-primary-foreground">
                            <Package className="w-5 h-5" />
                        </div>
                        <h2 className="font-display font-bold text-foreground text-lg">Add Inventory Item</h2>
                    </div>
                    <button onClick={onClose} className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors">
                        <X className="w-4 h-4 text-foreground" />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="p-5 space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Item Name</label>
                        <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Cooking Oil (5L)" required
                            className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-foreground mb-1.5">Current Quantity</label>
                            <input type="number" value={quantity} onChange={e => setQuantity(e.target.value)} placeholder="0" min="0" step="0.5" required
                                className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-foreground mb-1.5">Unit</label>
                            <select value={unit} onChange={e => setUnit(e.target.value)}
                                className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all">
                                {unitOptions.map(u => <option key={u} value={u}>{u}</option>)}
                            </select>
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Minimum Required</label>
                        <input type="number" value={minQuantity} onChange={e => setMinQuantity(e.target.value)} placeholder="Alert below this" min="0" step="0.5" required
                            className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
                        <p className="text-xs text-muted-foreground mt-1">You'll be alerted when stock falls below this level</p>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Supplier (Optional)</label>
                        <select value={supplierId} onChange={e => setSupplierId(e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all">
                            <option value="">Select a Supplier</option>
                            {suppliers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                        </select>
                    </div>
                    <div className="flex gap-3 pt-2">
                        <button type="button" onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-border text-foreground font-medium hover:bg-muted transition-colors">
                            Cancel
                        </button>
                        <button type="submit" className="flex-1 py-2.5 rounded-xl gradient-warm text-primary-foreground font-semibold hover:opacity-90 transition-opacity">
                            Add Item
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddInventoryItemModal;
