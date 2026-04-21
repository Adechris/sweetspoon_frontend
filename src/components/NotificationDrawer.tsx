import { X, Bell, Info, CheckCircle2, AlertCircle, Clock, Trash2, Check } from 'lucide-react';
import { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import {
    collection,
    query,
    where,
    orderBy,
    onSnapshot,
    updateDoc,
    doc,
    writeBatch,
    Timestamp,
    deleteDoc
} from 'firebase/firestore';
import { useApp } from '@/context/AppContext';
import { formatDistanceToNow } from 'date-fns';

interface Notification {
    id: string;
    title: string;
    message: string;
    createdAt: any;
    type: 'info' | 'success' | 'warning';
    read: boolean;
    branchId?: string;
    targetRole?: string;
}

interface NotificationDrawerProps {
    isOpen: boolean;
    onClose: () => void;
}

const NotificationDrawer = ({ isOpen, onClose }: NotificationDrawerProps) => {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [loading, setLoading] = useState(true);
    const { user } = useApp();

    useEffect(() => {
        if (!user) return;

        const notificationsRef = collection(db, 'notifications');
        let q;

        if (user.role === 'admin') {
            q = query(notificationsRef, orderBy('createdAt', 'desc'));
        } else {
            q = query(
                notificationsRef,
                orderBy('createdAt', 'desc')
            );
        }

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const newNotifications = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            } as Notification));

            setNotifications(newNotifications);
            setLoading(false);
        }, (error) => {
            console.error('Firestore subscription error:', error);
            setLoading(false);
        });

        return () => unsubscribe();
    }, [user]);

    const handleMarkAsRead = async (id: string) => {
        try {
            const notificationRef = doc(db, 'notifications', id);
            await updateDoc(notificationRef, { read: true });
        } catch (error) {
            console.error('Error marking notification as read:', error);
        }
    };

    const handleMarkAllAsRead = async () => {
        try {
            const batch = writeBatch(db);
            notifications.filter(n => !n.read).forEach(n => {
                const ref = doc(db, 'notifications', n.id);
                batch.update(ref, { read: true });
            });
            await batch.commit();
        } catch (error) {
            console.error('Error marking all as read:', error);
        }
    };

    const handleDeleteAll = async () => {
        if (!window.confirm('Delete all notifications? This cannot be undone.')) return;
        try {
            const batch = writeBatch(db);
            notifications.forEach(n => {
                const ref = doc(db, 'notifications', n.id);
                batch.delete(ref);
            });
            await batch.commit();
        } catch (error) {
            console.error('Error deleting notifications:', error);
        }
    };

    if (!isOpen) return null;

    const iconMap = {
        info: <Info className="w-5 h-5 text-blue-500" />,
        success: <CheckCircle2 className="w-5 h-5 text-success" />,
        warning: <AlertCircle className="w-5 h-5 text-amber-500" />
    };

    const formatTime = (timestamp: any) => {
        if (!timestamp) return 'Just now';
        const date = timestamp.toDate();
        return formatDistanceToNow(date, { addSuffix: true });
    };

    return (
        <div className="fixed inset-0 z-[100] flex justify-end">
            <div
                className="absolute inset-0 bg-foreground/20 backdrop-blur-sm transition-opacity animate-in fade-in"
                onClick={onClose}
            />
            <div className="relative w-full max-w-sm bg-card h-full shadow-2xl border-l border-border animate-in slide-in-from-right duration-300 flex flex-col">
                {/* Header */}
                <div className="p-5 border-b border-border flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg gradient-warm flex items-center justify-center text-primary-foreground">
                            <Bell className="w-4 h-4" />
                        </div>
                        <h2 className="font-display font-bold text-lg">Notifications</h2>
                    </div>
                    <button onClick={onClose} className="p-2 rounded-full hover:bg-muted transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Actions Toolbar */}
                <div className="px-4 py-2 bg-muted/30 border-b border-border flex items-center justify-between shrink-0">
                    <button
                        onClick={handleMarkAllAsRead}
                        disabled={notifications.filter(n => !n.read).length === 0}
                        className="text-[10px] font-black uppercase tracking-widest text-primary hover:opacity-70 disabled:opacity-30 flex items-center gap-1.5 transition-all"
                    >
                        <Check className="w-3 h-3" />
                        Mark All Read
                    </button>
                    <button
                        onClick={handleDeleteAll}
                        disabled={notifications.length === 0}
                        className="text-[10px] font-black uppercase tracking-widest text-destructive hover:opacity-70 disabled:opacity-30 flex items-center gap-1.5 transition-all"
                    >
                        <Trash2 className="w-3 h-3" />
                        Clear All
                    </button>
                </div>

                {/* List */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    {loading ? (
                        <div className="h-full flex items-center justify-center">
                            <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                        </div>
                    ) : notifications.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-4">
                            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                                <Bell className="w-8 h-8 opacity-20" />
                            </div>
                            <div>
                                <h3 className="font-bold text-foreground">All caught up!</h3>
                                <p className="text-xs text-muted-foreground mt-1">No new notifications to show right now.</p>
                            </div>
                        </div>
                    ) : (
                        notifications.map((notif) => (
                            <div
                                key={notif.id}
                                onClick={() => handleMarkAsRead(notif.id)}
                                className={`p-4 rounded-xl border transition-all cursor-pointer group relative overflow-hidden ${notif.read ? 'bg-card border-border' : 'bg-primary/5 border-primary/20 shadow-sm'
                                    }`}
                            >
                                {!notif.read && (
                                    <div className="absolute top-0 right-0 w-8 h-8 flex items-center justify-center">
                                        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                                    </div>
                                )}
                                <div className="flex gap-3">
                                    <div className="mt-1">{iconMap[notif.type] || iconMap.info}</div>
                                    <div className="flex-1 min-w-0">
                                        <h4 className={`text-sm font-bold truncate ${notif.read ? 'text-foreground' : 'text-primary'}`}>
                                            {notif.title}
                                        </h4>
                                        <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                                            {notif.message}
                                        </p>
                                        <div className="flex items-center gap-1.5 mt-3 text-[10px] text-muted-foreground/60">
                                            <Clock className="w-3 h-3" />
                                            {formatTime(notif.createdAt)}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer */}
                <div className="p-4 bg-muted/10 border-t border-border mt-auto">
                    <p className="text-[9px] text-center font-bold text-muted-foreground uppercase tracking-[0.2em]">
                        Sweet Spoon Real-time Core
                    </p>
                </div>
            </div>
        </div>
    );
};

export default NotificationDrawer;
