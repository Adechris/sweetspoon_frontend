import { useState, useEffect } from 'react';
import { X, UserPlus, Save } from 'lucide-react';
import { UserRole, User } from '@/types/restaurant';

interface StaffModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (data: any) => void;
    initialData?: User | null;
}

const StaffModal = ({ isOpen, onClose, onSave, initialData }: StaffModalProps) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState<UserRole>('staff');

    useEffect(() => {
        if (initialData) {
            setName(initialData.name);
            setEmail(initialData.email);
            setRole(initialData.role);
            setPassword(''); // Don't show existing password
        } else {
            setName('');
            setEmail('');
            setPassword('');
            setRole('staff');
        }
    }, [initialData, isOpen]);

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim() || !email.trim()) return;
        if (!initialData && !password.trim()) return; // Password required for NEW staff

        const payload: any = {
            name: name.trim(),
            email: email.trim(),
            role,
        };

        if (password.trim()) {
            payload.password = password.trim();
        }

        onSave(payload);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
            <div className="absolute inset-0 bg-foreground/40" />
            <div className="relative bg-card rounded-2xl border border-border shadow-elevated w-full max-w-md animate-scale-in" onClick={e => e.stopPropagation()}>
                <div className="flex items-center justify-between p-5 border-b border-border">
                    <div className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-xl gradient-warm flex items-center justify-center text-primary-foreground">
                            {initialData ? <Save className="w-5 h-5" /> : <UserPlus className="w-5 h-5" />}
                        </div>
                        <h2 className="font-display font-bold text-foreground text-lg">
                            {initialData ? 'Edit Staff Member' : 'Add Staff Member'}
                        </h2>
                    </div>
                    <button onClick={onClose} className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors">
                        <X className="w-4 h-4 text-foreground" />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="p-5 space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Full Name</label>
                        <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Chioma Nwosu" required
                            className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Email</label>
                        <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="chioma@sweetspoon.com" required
                            className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">
                            {initialData ? 'New Password (Leave blank to keep current)' : 'Default Password'}
                        </label>
                        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required={!initialData}
                            className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Role</label>
                        <select value={role} onChange={e => setRole(e.target.value as UserRole)}
                            className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all">
                            <option value="staff">Staff (Cashier/Kitchen)</option>
                            <option value="admin">Administrator (Manager)</option>
                        </select>
                    </div>

                    <div className="flex gap-3 pt-2">
                        <button type="button" onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-border text-foreground font-medium hover:bg-muted transition-colors">
                            Cancel
                        </button>
                        <button type="submit" className="flex-1 py-2.5 rounded-xl gradient-warm text-primary-foreground font-semibold hover:opacity-90 transition-opacity">
                            {initialData ? 'Save Changes' : 'Add Staff'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default StaffModal;
