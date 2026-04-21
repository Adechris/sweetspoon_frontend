import { useState, useEffect } from 'react';
import { X, UtensilsCrossed } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { uploadImageToCloudinary } from '@/lib/cloudinary';
import { toast } from 'sonner';

interface EditMenuItemModalProps {
    isOpen: boolean;
    onClose: () => void;
    onUpdate: (id: string, data: any) => void;
    product: any;
}

const EditMenuItemModal = ({ isOpen, onClose, onUpdate, product }: EditMenuItemModalProps) => {
    const { categories } = useApp();
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');
    const [categoryId, setCategoryId] = useState('');
    const [available, setAvailable] = useState(true);
    const [image, setImage] = useState('');
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        if (product) {
            setName(product.name || '');
            setDescription(product.description || '');
            setPrice(String(product.price || ''));
            setCategoryId(String(product.category_id || product.categoryId || ''));
            setAvailable(product.available !== undefined ? product.available : true);
            setImage(product.image || '');
        }
    }, [product, isOpen]);

    if (!isOpen || !product) return null;

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploading(true);
        try {
            const url = await uploadImageToCloudinary(file);
            setImage(url);
            toast.success('Image uploaded successfully');
        } catch (err: any) {
            console.error('Upload error:', err);
            toast.error(err.message || 'Failed to upload image');
        } finally {
            setUploading(false);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim() || !price || !categoryId) return;
        onUpdate(product.id, {
            name: name.trim(),
            description: description.trim(),
            price: parseFloat(price),
            category_id: categoryId,
            image,
            available,
        });
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
            <div className="absolute inset-0 bg-foreground/40" />
            <div className="relative bg-card rounded-2xl border border-border shadow-elevated w-full max-w-md animate-scale-in max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
                <div className="flex items-center justify-between p-5 border-b border-border sticky top-0 bg-card rounded-t-2xl z-10">
                    <div className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-xl gradient-warm flex items-center justify-center text-primary-foreground">
                            <UtensilsCrossed className="w-5 h-5" />
                        </div>
                        <h2 className="font-display font-bold text-foreground text-lg">Edit Menu Item</h2>
                    </div>
                    <button onClick={onClose} className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors">
                        <X className="w-4 h-4 text-foreground" />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="p-5 space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Item Name</label>
                        <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Fried Rice Special" required
                            className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Description</label>
                        <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Brief description of the dish" rows={2}
                            className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all resize-none" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-foreground mb-1.5">Price (₦)</label>
                            <input type="number" value={price} onChange={e => setPrice(e.target.value)} placeholder="0" min="0" step="100" required
                                className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-foreground mb-1.5">Category</label>
                            <select value={categoryId} onChange={e => setCategoryId(e.target.value)}
                                className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all">
                                {categories.map(c => (
                                    <option key={c.id} value={c.id}>{c.icon} {c.name}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Item Image</label>
                        <div className="flex items-center gap-4">
                            {image && <img src={image} alt="Preview" className="w-16 h-16 rounded-xl object-cover border border-border" />}
                            <input type="file" onChange={handleImageUpload} disabled={uploading}
                                className="block w-full text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 transition-all cursor-pointer" />
                        </div>
                        {uploading && <p className="text-[10px] text-primary mt-1 font-bold animate-pulse">Uploading...</p>}
                    </div>
                    <div className="flex items-center gap-3">
                        <label className="text-sm font-medium text-foreground">Available</label>
                        <button type="button" onClick={() => setAvailable(!available)}
                            className={`w-11 h-6 rounded-full transition-colors relative ${available ? 'bg-success' : 'bg-muted'}`}>
                            <div className={`w-5 h-5 rounded-full bg-white shadow-sm absolute top-0.5 transition-transform ${available ? 'translate-x-5' : 'translate-x-0.5'}`} />
                        </button>
                    </div>
                    <div className="flex gap-3 pt-2">
                        <button type="button" onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-border text-foreground font-medium hover:bg-muted transition-colors">
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={uploading}
                            className={`flex-1 py-2.5 rounded-xl gradient-warm text-primary-foreground font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2 ${uploading ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            {uploading ? 'Saving Upload...' : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditMenuItemModal;
