import { X, Printer, Download, UtensilsCrossed } from 'lucide-react';

interface ReceiptModalProps {
    isOpen: boolean;
    onClose: () => void;
    order: {
        id: string;
        customerName?: string;
        items: any[];
        total: number;
        createdAt: string;
        branch_name?: string;
    };
}

const ReceiptModal = ({ isOpen, onClose, order }: ReceiptModalProps) => {
    if (!isOpen) return null;

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-foreground/60 backdrop-blur-sm" onClick={onClose} />

            <div className="relative bg-white text-black w-full max-w-sm rounded-lg shadow-2xl overflow-hidden animate-scale-in no-scroll shadow-black/20">
                {/* Close Button (Hidden on Print) */}
                <button
                    onClick={onClose}
                    className="absolute right-4 top-4 p-2 rounded-full hover:bg-black/5 transition-colors print:hidden"
                >
                    <X className="w-5 h-5" />
                </button>

                {/* Receipt Content */}
                <div id="receipt-content" className="p-8 font-mono text-sm print:p-0">
                    <div className="text-center mb-6">
                        <div className="flex justify-center mb-2">
                            <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white">
                                <UtensilsCrossed className="w-6 h-6" />
                            </div>
                        </div>
                        <h2 className="text-xl font-bold uppercase tracking-tight">Sweet Spoon</h2>
                        <p className="text-xs text-muted-foreground uppercase">{order.branch_name || 'Main Branch'}</p>
                    </div>

                    <div className="border-t border-dashed border-black/20 py-4 space-y-1">
                        <div className="flex justify-between">
                            <span>Order ID:</span>
                            <span className="font-bold">#{order.id.toString().slice(-6)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Date:</span>
                            <span>{new Date(order.createdAt).toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Type:</span>
                            <span>POS Order</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Customer:</span>
                            <span>{order.customerName || 'Guest'}</span>
                        </div>
                    </div>

                    <div className="border-t border-dashed border-black/20 py-4">
                        <div className="grid grid-cols-12 gap-2 font-bold mb-2">
                            <span className="col-span-6">Item</span>
                            <span className="col-span-2 text-center">Qty</span>
                            <span className="col-span-4 text-right">Price</span>
                        </div>
                        {order.items.map((item, idx) => (
                            <div key={idx} className="grid grid-cols-12 gap-2 py-1">
                                <span className="col-span-6 truncate">{item.productName}</span>
                                <span className="col-span-2 text-center">x{item.quantity}</span>
                                <span className="col-span-4 text-right">₦{((item.price || 0) * item.quantity).toLocaleString()}</span>
                            </div>
                        ))}
                    </div>

                    <div className="border-t-2 border-black pt-4 space-y-2">
                        <div className="flex justify-between text-lg font-black">
                            <span>TOTAL</span>
                            <span>₦{order.total.toLocaleString()}</span>
                        </div>
                        <div className="text-[10px] text-center text-muted-foreground mt-8">
                            <p>Thank you for choosing Sweet Spoon!</p>
                            <p>Please come again.</p>
                        </div>
                    </div>
                </div>

                {/* Print/Actions (Hidden on Print) */}
                <div className="p-4 bg-muted/30 flex gap-3 print:hidden border-t border-border">
                    <button
                        onClick={handlePrint}
                        className="flex-1 bg-black text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.98] transition-all"
                    >
                        <Printer className="w-5 h-5" />
                        Print Receipt
                    </button>
                    <button
                        onClick={onClose}
                        className="flex-1 bg-white border border-border py-3 rounded-xl font-bold hover:bg-muted transition-colors"
                    >
                        Close
                    </button>
                </div>
            </div>

            <style>{`
                @media print {
                    body * {
                        visibility: hidden;
                    }
                    #receipt-content, #receipt-content * {
                        visibility: visible;
                    }
                    #receipt-content {
                        position: absolute;
                        left: 0;
                        top: 0;
                        width: 100%;
                        background: white !important;
                        color: black !important;
                    }
                    .print\\:hidden {
                        display: none !important;
                    }
                }
            `}</style>
        </div>
    );
};

export default ReceiptModal;
