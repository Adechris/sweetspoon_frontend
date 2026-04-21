import { ReactNode, useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import {
  LayoutDashboard, UtensilsCrossed, ShoppingCart, Users, Package, BarChart3,
  QrCode, LogOut, Menu as MenuIcon, X, ChevronRight, Building2, CreditCard, Bell, Tag,
  Wallet, Monitor, Utensils
} from 'lucide-react';
import NotificationDrawer from './NotificationDrawer';

interface NavItem {
  label: string;
  path: string;
  icon: ReactNode;
}

const DashboardLayout = ({ children, navItems }: { children: ReactNode; navItems: NavItem[] }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const { user, logout, unreadCount } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-foreground/30 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 sidebar-glass text-sidebar-foreground flex flex-col transform transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-5 flex items-center gap-3 border-b border-sidebar-border">
          <div className="flex items-center gap-3 px-2 mb-10 overflow-hidden">
            <div className="w-10 h-10 rounded-xl gradient-warm flex items-center justify-center text-primary-foreground shadow-lg shrink-0">
              <Utensils className="w-6 h-6" />
            </div>
            <div className="transition-all duration-300">
              <h1 className="text-xl font-black leading-none tracking-tighter">Sweet <span className="text-primary">Spoon</span></h1>
              <span className="text-[10px] text-sidebar-foreground/60 uppercase font-black tracking-widest">{user?.role.replace('_', ' ')}</span>

              {/* <p className="text-[8px] font-black text-muted-foreground uppercase tracking-widest mt-1">Enterprise CMS</p> */}
            </div>
          </div>

          <button className="lg:hidden ml-auto" onClick={() => setSidebarOpen(false)}>
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map(item => {
            const active = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${active
                  ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                  : 'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                  }`}
              >
                {item.icon}
                {item.label}
                {active && <ChevronRight className="w-4 h-4 ml-auto" />}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-sidebar-border">
          <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-sidebar-foreground/70 hover:bg-sidebar-accent w-full transition-all">
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-card border-b border-border flex items-center px-4 lg:px-6 gap-4 sticky top-0 z-30">
          <div className="lg:hidden flex items-center gap-2">
            <button onClick={() => setSidebarOpen(true)} className="p-2 rounded-lg hover:bg-muted transition-colors">
              <MenuIcon className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>
          <div className="flex-1" />
          <div className="flex items-center gap-3">
            <button
              onClick={() => setNotificationsOpen(true)}
              className="w-9 h-9 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors relative"
            >
              <Bell className="w-4.5 h-4.5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-[10px] font-bold text-primary-foreground rounded-full border-2 border-card flex items-center justify-center animate-pulse shadow-md">
                  {unreadCount}
                </span>
              )}
            </button>
            <div className="w-9 h-9 rounded-full gradient-warm flex items-center justify-center text-primary-foreground text-sm font-bold">
              {user?.name.charAt(0)}
            </div>
            <span className="hidden sm:block text-sm font-medium text-foreground">{user?.name}</span>
          </div>
        </header>
        <main className="flex-1 p-4 lg:p-6 overflow-auto">
          {children}
        </main>
      </div>

      <NotificationDrawer
        isOpen={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
      />
    </div>
  );
};

export default DashboardLayout;

export const adminNav: NavItem[] = [
  { label: 'Dashboard', path: '/admin/dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
  { label: 'Orders', path: '/admin/orders', icon: <ShoppingCart className="w-5 h-5" /> },
  { label: 'POS Terminal', path: '/admin/pos', icon: <Monitor className="w-5 h-5" /> },
  { label: 'Menu', path: '/admin/menu', icon: <UtensilsCrossed className="w-5 h-5" /> },
  { label: 'Categories', path: '/admin/categories', icon: <Tag className="w-5 h-5" /> },
  { label: 'Inventory', path: '/admin/inventory', icon: <Package className="w-5 h-5" /> },
  { label: 'Suppliers', path: '/admin/suppliers', icon: <Users className="w-5 h-5" /> },
  { label: 'Expenses', path: '/admin/expenses', icon: <Wallet className="w-5 h-5" /> },
  { label: 'Staff', path: '/admin/staff', icon: <Users className="w-5 h-5" /> },
  { label: 'Sales Reports', path: '/admin/reports', icon: <BarChart3 className="w-5 h-5" /> },
  { label: 'Settings', path: '/admin/settings', icon: <LayoutDashboard className="w-5 h-5" /> },
];

export const staffNav: NavItem[] = [
  { label: 'Dashboard', path: '/admin/dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
  { label: 'Orders', path: '/admin/orders', icon: <ShoppingCart className="w-5 h-5" /> },
  { label: 'POS Terminal', path: '/admin/pos', icon: <Monitor className="w-5 h-5" /> },
  { label: 'Menu', path: '/admin/menu', icon: <UtensilsCrossed className="w-5 h-5" /> },
  { label: 'Categories', path: '/admin/categories', icon: <Tag className="w-5 h-5" /> },
  { label: 'Settings', path: '/admin/settings', icon: <LayoutDashboard className="w-5 h-5" /> },
];
