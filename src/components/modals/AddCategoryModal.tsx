import { useState } from 'react';
import { X, Tag } from 'lucide-react';

interface AddCategoryModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAdd: (data: { name: string; icon: string }) => void;
}

const AddCategoryModal = ({ isOpen, onClose, onAdd }: AddCategoryModalProps) => {
    const [name, setName] = useState('');
    const [icon, setIcon] = useState('Utensils');

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;
        onAdd({ name: name.trim(), icon });
        setName('');
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
            <div className="absolute inset-0 bg-foreground/40" />
            <div className="relative bg-card rounded-2xl border border-border shadow-elevated w-full max-w-sm animate-scale-in" onClick={e => e.stopPropagation()}>
                <div className="flex items-center justify-between p-5 border-b border-border">
                    <div className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-xl gradient-warm flex items-center justify-center text-primary-foreground">
                            <Tag className="w-5 h-5" />
                        </div>
                        <h2 className="font-display font-bold text-foreground text-lg">Add Category</h2>
                    </div>
                    <button onClick={onClose} className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors">
                        <X className="w-4 h-4 text-foreground" />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="p-5 space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Category Name</label>
                        <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Desserts" required
                            className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Icon Key</label>
                        <select value={icon} onChange={e => setIcon(e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all">
                            <option value="Utensils">Utensils</option>
                            <option value="Coffee">Coffee</option>
                            <option value="Pizza">Pizza</option>
                            <option value="IceCream">Ice Cream</option>
                            <option value="Flame">Hot/Spicy</option>
                            <option value="Beer">Drinks</option>
                        </select>
                    </div>
                    <div className="flex gap-3 pt-2">
                        <button type="button" onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-border text-foreground font-medium hover:bg-muted transition-colors">
                            Cancel
                        </button>
                        <button type="submit" className="flex-1 py-2.5 rounded-xl gradient-warm text-primary-foreground font-semibold hover:opacity-90 transition-opacity">
                            Add Category
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddCategoryModal;
