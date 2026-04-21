import { useState, useEffect } from 'react';
import { X, Plus, Trash2, Package } from 'lucide-react';
import { useApp } from '@/context/AppContext';

interface RecipeModalProps {
    isOpen: boolean;
    onClose: () => void;
    product: any;
}

const RecipeModal = ({ isOpen, onClose, product }: RecipeModalProps) => {
    const { inventory, token } = useApp();
    const [ingredients, setIngredients] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    // Form for new ingredient
    const [selectedInventoryId, setSelectedInventoryId] = useState('');
    const [quantity, setQuantity] = useState('1');

    const fetchRecipe = async () => {
        if (!product) return;
        setLoading(true);
        try {
            const res = await fetch(`http://localhost:5000/api/recipes/${product.id}`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await res.json();
            setIngredients(data.ingredients || []);
        } catch (err) {
            console.error('Fetch recipe error:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (isOpen && product) {
            fetchRecipe();
        }
    }, [isOpen, product]);

    const handleAddIngredient = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedInventoryId || !quantity) return;

        try {
            const res = await fetch('http://localhost:5000/api/recipes', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    product_id: product.id,
                    inventory_id: selectedInventoryId,
                    quantity_required: parseFloat(quantity)
                })
            });
            if (res.ok) {
                fetchRecipe();
                setSelectedInventoryId('');
                setQuantity('1');
            }
        } catch (err) {
            console.error('Add ingredient error:', err);
        }
    };

    const handleRemoveIngredient = async (id: number) => {
        try {
            const res = await fetch(`http://localhost:5000/api/recipes/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.ok) fetchRecipe();
        } catch (err) {
            console.error('Remove ingredient error:', err);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-foreground/40" onClick={onClose} />
            <div className="relative bg-card rounded-2xl border border-border p-6 shadow-elevated w-full max-w-md animate-scale-in">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-xl font-bold text-foreground">Recipe: {product.name}</h2>
                        <p className="text-xs text-muted-foreground mt-1">Define which ingredients are used for this item.</p>
                    </div>
                    <button onClick={onClose} className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                        <X className="w-4 h-4" />
                    </button>
                </div>

                {/* Add new ingredient */}
                <form onSubmit={handleAddIngredient} className="bg-muted/30 p-4 rounded-xl space-y-3 mb-6">
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">Ingredient</label>
                            <select
                                value={selectedInventoryId}
                                onChange={e => setSelectedInventoryId(e.target.value)}
                                className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm"
                            >
                                <option value="">Select Item</option>
                                {inventory.map(item => (
                                    <option key={item.id} value={item.id}>{item.name} ({item.unit})</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">Qty Required</label>
                            <input
                                type="number"
                                step="0.01"
                                value={quantity}
                                onChange={e => setQuantity(e.target.value)}
                                className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm"
                            />
                        </div>
                    </div>
                    <button type="submit" className="w-full py-2 rounded-lg gradient-warm text-primary-foreground text-xs font-bold flex items-center justify-center gap-2">
                        <Plus className="w-3.0 h-3.0" /> Add to Recipe
                    </button>
                </form>

                {/* Ingredients list */}
                <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
                    {loading ? (
                        <p className="text-center py-4 text-sm text-muted-foreground animate-pulse">Loading recipe...</p>
                    ) : ingredients.length > 0 ? (
                        ingredients.map(ing => (
                            <div key={ing.id} className="flex items-center justify-between p-3 rounded-xl border border-border group hover:border-primary/50 transition-colors">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                                        <Package className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-foreground">{ing.ingredient_name}</p>
                                        <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-tighter">Uses {ing.quantity_required} {ing.unit}</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => handleRemoveIngredient(ing.id)}
                                    className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 opacity-0 group-hover:opacity-100 transition-all"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-8 border-2 border-dashed border-border rounded-xl">
                            <Package className="w-8 h-8 text-muted-foreground/30 mx-auto mb-2" />
                            <p className="text-sm text-muted-foreground">No ingredients linked yet.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default RecipeModal;
