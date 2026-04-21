import { useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CartProvider } from "@/context/CartContext";
import { MenuProvider } from "@/context/MenuContext";
import { AppProvider, useApp } from "@/context/AppContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import DashboardLayout, { adminNav, staffNav } from "@/components/DashboardLayout";
import Settings from "./pages/branch-admin/Settings";
import Index from "./pages/Index";
import MenuPage from "./pages/MenuPage";
import CheckoutPage from "./pages/CheckoutPage";
import ContactPage from "./pages/ContactPage";
import AdminLoginPage from "./pages/AdminLoginPage";
import NotFound from "./pages/NotFound";
import { useLocation } from "react-router-dom";

// Branch Admin Pages
import Dashboard from "./pages/branch-admin/Dashboard";
import Orders from "./pages/branch-admin/Orders";
import POS from "./pages/branch-admin/POS";
import AdminMenu from "./pages/branch-admin/Menu";
import Categories from "./pages/branch-admin/Categories";
import Tables from "./pages/branch-admin/Tables";
import Inventory from "./pages/branch-admin/Inventory";
import Suppliers from "./pages/branch-admin/Suppliers";
import Expenses from "./pages/branch-admin/Expenses";
import Staff from "./pages/branch-admin/Staff";
import Reports from "./pages/branch-admin/Reports";

const queryClient = new QueryClient();

// Protected route wrapper
const ProtectedAdmin = ({ children }: { children: React.ReactNode }) => {
  const { user, token } = useApp();
  if (!token || !user) {
    return <Navigate to="/admin/login" replace />;
  }
  return <>{children}</>;
};

// Admin layout wrapper
const AdminDashboard = ({ children }: { children: React.ReactNode }) => {
  const { user } = useApp();
  const navItems = user?.role === 'staff' ? staffNav : adminNav;

  return (
    <ProtectedAdmin>
      <DashboardLayout navItems={navItems}>
        {children}
      </DashboardLayout>
    </ProtectedAdmin>
  );
};

const AppContent = () => {
  const location = useLocation();
  const isAdminPath = location.pathname.startsWith("/admin");
  const { logout, user } = useApp();

  // Idle Timeout Logic (5 minutes)
  useEffect(() => {
    if (!user || !isAdminPath || location.pathname === "/admin/login") return;

    let timeoutId: any;

    const resetTimer = () => {
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        logout();
      }, 5 * 60 * 1000); // 5 minutes (300,000 ms)
    };

    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'];
    events.forEach(event => window.addEventListener(event, resetTimer));

    resetTimer();

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      events.forEach(event => window.removeEventListener(event, resetTimer));
    };
  }, [user, isAdminPath, location.pathname, logout]);

  return (
    <div className="flex min-h-screen flex-col">
      {!isAdminPath && <Navbar />}
      <main className="flex-1">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Index />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Admin Login */}
          <Route path="/admin/login" element={<AdminLoginPage />} />

          {/* Admin Dashboard Routes */}
          <Route path="/admin" element={<AdminDashboard><Dashboard /></AdminDashboard>} />
          <Route path="/admin/dashboard" element={<AdminDashboard><Dashboard /></AdminDashboard>} />
          <Route path="/admin/orders" element={<AdminDashboard><Orders /></AdminDashboard>} />
          <Route path="/admin/pos" element={<AdminDashboard><POS /></AdminDashboard>} />
          <Route path="/admin/menu" element={<AdminDashboard><AdminMenu /></AdminDashboard>} />
          <Route path="/admin/categories" element={<AdminDashboard><Categories /></AdminDashboard>} />
          <Route path="/admin/inventory" element={<AdminDashboard><Inventory /></AdminDashboard>} />
          <Route path="/admin/suppliers" element={<AdminDashboard><Suppliers /></AdminDashboard>} />
          <Route path="/admin/expenses" element={<AdminDashboard><Expenses /></AdminDashboard>} />
          <Route path="/admin/staff" element={<AdminDashboard><Staff /></AdminDashboard>} />
          <Route path="/admin/reports" element={<AdminDashboard><Reports /></AdminDashboard>} />
          <Route path="/admin/settings" element={<AdminDashboard><Settings /></AdminDashboard>} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!isAdminPath && <Footer />}
    </div>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AppProvider>
        <MenuProvider>
          <CartProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <AppContent />
            </BrowserRouter>
          </CartProvider>
        </MenuProvider>
      </AppProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
