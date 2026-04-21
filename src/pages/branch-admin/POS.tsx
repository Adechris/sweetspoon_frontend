import { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import {
    Search, ShoppingCart, Trash2, CreditCard,
    User, ChevronRight, Package, UtensilsCrossed,
    Printer, Smartphone, Monitor
} from 'lucide-react';
import { Product } from '@/types/restaurant';
import { toast } from 'sonner';
import ReceiptModal from '@/components/modals/ReceiptModal';

const POSPage = () => {
    const { products, user, addOrder, categories } = useApp();
    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [cart, setCart] = useState<any[]>([]);
    const [customerName, setCustomerName] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);

    // Receipt State
    const [receiptOrder, setReceiptOrder] = useState<any>(null);
    const [isReceiptOpen, setIsReceiptOpen] = useState(false);

    // Filter products
    const filteredProducts = products.filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || String(p.categoryId) === String(selectedCategory);
        return matchesSearch && matchesCategory;
    });

    const addToCart = (product: Product) => {
        const existing = cart.find(item => item.id === product.id);
        if (existing) {
            setCart(cart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
        } else {
            setCart([...cart, { ...product, quantity: 1 }]);
        }
    };

    const removeFromCart = (id: string) => {
        setCart(cart.filter(item => item.id !== id));
    };

    const updateQuantity = (id: string, delta: number) => {
        setCart(cart.map(item => {
            if (item.id === id) {
                const newQty = Math.max(1, item.quantity + delta);
                return { ...item, quantity: newQty };
            }
            return item;
        }));
    };

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const handleCheckout = async () => {
        if (cart.length === 0) return toast.error('Cart is empty');

        setIsProcessing(true);
        try {
            const order = await addOrder({
                userId: user?.id,
                items: cart.map(item => ({
                    productId: item.id,
                    productName: item.name,
                    quantity: item.quantity,
                    price: item.price
                })),
                customer_name: customerName,
                total,
                status: 'completed', // POS orders are often completed immediately
                payment_status: 'paid'
            });

            if (order) {
                setReceiptOrder(order);
                setIsReceiptOpen(true);
            }

            setCart([]);
            setCustomerName('');
            toast.success('Check-out successful!');
        } catch (err) {
            toast.error('Failed to process check-out');
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <>
            <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-140px)] animate-fade-in">

                {/* Product Selection Area */}
                <div className="flex-1 flex flex-col min-w-0">
                    <div className="bg-card rounded-2xl border border-border p-4 mb-4 flex flex-wrap gap-4 items-center">
                        <div className="relative flex-1 min-w-[200px]">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <input
                                type="text"
                                placeholder="Search products..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                            />
                        </div>
                        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                            <button
                                onClick={() => setSelectedCategory('All')}
                                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${selectedCategory === 'All' ? 'gradient-warm text-white shadow-md' : 'bg-muted text-muted-foreground hover:bg-muted/80'}`}
                            >
                                All
                            </button>
                            {categories.map(cat => (
                                <button
                                    key={cat.id}
                                    onClick={() => setSelectedCategory(String(cat.id))}
                                    className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${selectedCategory === String(cat.id) ? 'gradient-warm text-white shadow-md' : 'bg-muted text-muted-foreground hover:bg-muted/80'
                                        }`}
                                >
                                    {cat.name}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto pr-2 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 pb-4">
                        {filteredProducts.map(product => (
                            <button
                                key={product.id}
                                onClick={() => addToCart(product)}
                                className="bg-card rounded-2xl border border-border p-3 text-left hover:border-primary/50 transition-all hover:shadow-md group flex flex-col"
                            >
                                <div className="aspect-square rounded-xl bg-muted overflow-hidden mb-3">
                                    {product.image ? (
                                        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                                            <UtensilsCrossed className="w-8 h-8 opacity-20" />
                                        </div>
                                    )}
                                </div>
                                <h4 className="font-bold text-foreground text-sm line-clamp-1">{product.name}</h4>
                                <p className="text-secondary-foreground font-black mt-1">₦{product.price.toLocaleString()}</p>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Cart & Checkout Area */}
                <div className="w-full lg:w-[400px] bg-card rounded-2xl border border-border flex flex-col shadow-sm">
                    <div className="p-4 border-b border-border flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <ShoppingCart className="w-5 h-5 text-primary" />
                            <span className="font-bold">Current Order</span>
                        </div>
                        <button onClick={() => setCart([])} className="text-xs text-muted-foreground hover:text-destructive">Clear All</button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        {cart.map(item => (
                            <div key={item.id} className="flex items-center gap-3 bg-muted/30 p-2 rounded-xl group">
                                <div className="w-12 h-12 rounded-lg bg-background overflow-hidden flex-shrink-0">
                                    <img src={item.image} alt="" className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="font-bold text-sm truncate">{item.name}</p>
                                    <p className="text-xs text-muted-foreground">₦{item.price.toLocaleString()}</p>
                                </div>
                                <div className="flex items-center bg-background rounded-lg border border-input h-8">
                                    <button onClick={() => updateQuantity(item.id, -1)} className="px-2 hover:bg-muted font-bold text-lg">-</button>
                                    <span className="px-2 text-xs font-bold">{item.quantity}</span>
                                    <button onClick={() => updateQuantity(item.id, 1)} className="px-2 hover:bg-muted font-bold text-lg">+</button>
                                </div>
                                <button onClick={() => removeFromCart(item.id)} className="p-1.5 text-muted-foreground hover:text-destructive">
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        ))}
                        {cart.length === 0 && (
                            <div className="h-full flex flex-col items-center justify-center text-muted-foreground opacity-50 py-12">
                                <ShoppingCart className="w-12 h-12 mb-4" />
                                <p className="text-sm italic">Cart is empty</p>
                            </div>
                        )}
                    </div>

                    <div className="p-4 bg-muted/20 space-y-4 border-t border-border">
                        <div className="w-full">
                            <label className="block text-[10px] font-bold uppercase text-muted-foreground mb-1">Customer</label>
                            <div className="relative">
                                <User className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                                <input
                                    type="text"
                                    placeholder="Guest Name"
                                    value={customerName}
                                    onChange={e => setCustomerName(e.target.value)}
                                    className="w-full pl-8 pr-3 py-2 rounded-lg bg-background border border-input text-xs focus:ring-1 focus:ring-primary outline-none"
                                />
                            </div>
                        </div>

                        <div className="space-y-1 pt-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Subtotal</span>
                                <span>₦{total.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-lg font-black text-foreground">
                                <span>Total</span>
                                <span className="text-primary font-display">₦{total.toLocaleString()}</span>
                            </div>
                        </div>

                        <button
                            onClick={handleCheckout}
                            disabled={cart.length === 0 || isProcessing}
                            className="w-full py-4 rounded-2xl gradient-warm text-white font-bold flex items-center justify-center gap-3 shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:scale-100"
                        >
                            <CreditCard className="w-5 h-5" />
                            {isProcessing ? 'Processing...' : 'Complete Check-out'}
                        </button>
                    </div>
                </div>
            </div>

            {receiptOrder && (
                <ReceiptModal
                    isOpen={isReceiptOpen}
                    onClose={() => setIsReceiptOpen(false)}
                    order={receiptOrder}
                />
            )}
        </>
    );
};

export default POSPage;
