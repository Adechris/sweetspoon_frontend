import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Product, Order, InventoryItem, CartItem, SalesData, Supplier, PaginationMetadata } from '../types/restaurant';
import { toast } from 'sonner';

// Firebase Imports
import { db, addNotification } from '@/lib/firebase';
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';

interface AppContextType {
  // Auth
  user: User | null;
  token: string | null;
  login: (email: string, password: string, role?: string) => Promise<boolean>;
  logout: () => void;

  // Data
  categories: any[];
  products: Product[];
  orders: Order[];
  inventory: InventoryItem[];
  suppliers: Supplier[];
  expenses: any[];
  staff: User[];
  pagination: {
    orders: PaginationMetadata;
    inventory: PaginationMetadata;
    suppliers: PaginationMetadata;
    expenses: PaginationMetadata;
    categories: PaginationMetadata;
    products: PaginationMetadata;
  };

  // Actions
  formatOrderId: (id: string | number) => string;
  fetchOrders: (page?: number, limit?: number, filters?: any) => Promise<void>;
  fetchInventory: (page?: number, limit?: number, filters?: any) => Promise<void>;
  fetchSuppliers: (page?: number, limit?: number, filters?: any) => Promise<void>;
  fetchExpenses: (page?: number, limit?: number, filters?: any) => Promise<void>;
  fetchCategories: (page?: number, limit?: number) => Promise<void>;
  fetchProducts: (page?: number, limit?: number, categoryId?: string) => Promise<void>;

  addProduct: (data: any) => Promise<void>;
  updateProduct: (id: string, data: any) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  addCategory: (data: any) => Promise<void>;
  updateCategory: (id: string, data: any) => Promise<void>;
  deleteCategory: (id: string) => Promise<void>;
  addOrder: (data: any) => Promise<any>;
  updateOrderStatus: (id: string, status: string) => Promise<void>;
  processPayment: (id: string, method: string) => Promise<void>;

  addInventoryItem: (data: any) => Promise<void>;
  updateInventoryItem: (id: string, data: any) => Promise<void>;
  deleteInventoryItem: (id: string) => Promise<void>;

  addSupplier: (data: any) => Promise<void>;
  updateSupplier: (id: string, data: any) => Promise<void>;
  deleteSupplier: (id: string) => Promise<void>;

  addExpense: (data: any) => Promise<void>;
  updateExpense: (id: string, data: any) => Promise<void>;
  deleteExpense: (id: string) => Promise<void>;

  addStaff: (data: any) => Promise<void>;
  updateStaff: (id: string, data: any) => Promise<void>;
  toggleStaffStatus: (id: string, targetRole?: string) => Promise<void>;
  hardDeleteStaff: (id: string) => Promise<void>;

  // Cart (Local)
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;

  // Analytics
  getStats: (period?: string, startDate?: string, endDate?: string, page?: number, limit?: number) => Promise<any>;
  getOverallStats: () => Promise<any>;
  lowStockCount: number;
  unreadCount: number;
  changePassword: (current: string, next: string) => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const API_URL = 'http://localhost:5000/api';


export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('token'));
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const [categories, setCategories] = useState<any[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [staff, setStaff] = useState<User[]>([]);
  const [expenses, setExpenses] = useState<any[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const [pagination, setPagination] = useState({
    orders: { total: 0, pages: 1, currentPage: 1, limit: 10 },
    inventory: { total: 0, pages: 1, currentPage: 1, limit: 10 },
    suppliers: { total: 0, pages: 1, currentPage: 1, limit: 10 },
    expenses: { total: 0, pages: 1, currentPage: 1, limit: 10 },
    categories: { total: 0, pages: 1, currentPage: 1, limit: 10 },
    products: { total: 0, pages: 1, currentPage: 1, limit: 12 },
  });

  // API Helper
  const apiCall = async (endpoint: string, options: any = {}) => {
    const url = `${API_URL}${endpoint}`;
    const headers = {
      'Content-Type': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
      ...options.headers,
    };

    const response = await fetch(url, { ...options, headers });

    if (response.status === 401) {
      console.warn('API Unauthorized! Token failing. Clearing session...');
      logout();
    }

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Something went wrong');
    }
    return data;
  };

  // Auth Actions
  const login = async (email: string, password: string, role?: string) => {
    try {
      const data = await apiCall('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password, role }),
      });
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      toast.success('Logged in successfully');
      return true;
    } catch (err: any) {
      toast.error(err.message);
      return false;
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    toast.success('Logged out');
  };

  const formatOrderId = (id: string | number) => {
    return `#ORD-${String(id).padStart(4, '0')}`;
  };

  // Individual Fetchers
  const fetchOrders = async (page = 1, limit = 10, filters: any = {}) => {
    if (!token) return;
    const params = new URLSearchParams({ page: String(page), limit: String(limit), ...filters });
    const data = await apiCall(`/orders?${params.toString()}`);

    const normalizeOrder = (o: any) => ({
      ...o,
      customerName: o.customer_name,
      paymentMethod: o.payment_method,
      paymentStatus: o.payment_status,
      items: o.items.map((i: any) => ({
        ...i,
        productId: i.product_id,
        productName: i.product_name || i.name
      }))
    });

    setOrders(data.orders.map(normalizeOrder));
    setPagination(prev => ({ ...prev, orders: data.pagination }));
  };

  const fetchInventory = async (page = 1, limit = 10, filters: any = {}) => {
    if (!token) return;
    const params = new URLSearchParams({ page: String(page), limit: String(limit), ...filters });
    const data = await apiCall(`/inventory?${params.toString()}`);
    setInventory(data.inventory);
    setPagination(prev => ({ ...prev, inventory: data.pagination }));
  };

  const fetchSuppliers = async (page = 1, limit = 10, filters: any = {}) => {
    if (!token) return;
    const params = new URLSearchParams({ page: String(page), limit: String(limit), ...filters });
    const data = await apiCall(`/suppliers?${params.toString()}`);
    setSuppliers(data.suppliers);
    setPagination(prev => ({ ...prev, suppliers: data.pagination }));
  };

  const fetchExpenses = async (page = 1, limit = 10, filters: any = {}) => {
    if (!token) return;
    const params = new URLSearchParams({ page: String(page), limit: String(limit), ...filters });
    const data = await apiCall(`/expenses?${params.toString()}`);
    setExpenses(data.expenses);
    setPagination(prev => ({ ...prev, expenses: data.pagination }));
  };

  const fetchCategories = async (page = 1, limit = 10) => {
    try {
      const data = await apiCall(`/products/categories?page=${page}&limit=${limit}`);
      setCategories(data.categories);
      setPagination(prev => ({ ...prev, categories: data.pagination }));
    } catch (err) {
      console.error('Fetch categories error:', err);
    }
  };

  const fetchProducts = async (page = 1, limit = 12, categoryId?: string) => {
    try {
      const catQuery = categoryId ? `categoryId=${categoryId}&` : '';
      const data = await apiCall(`/products?${catQuery}page=${page}&limit=${limit}`);

      const normalizedProducts = data.products.map((p: any) => ({
        ...p,
        categoryId: p.category_id || p.categoryId
      }));

      setProducts(normalizedProducts);
      setPagination(prev => ({ ...prev, products: data.pagination }));
    } catch (err) {
      console.error('Fetch products error:', err);
    }
  };

  // Data Fetching
  const fetchAll = async () => {
    try {
      // Publicly available data (always fetch)
      await Promise.all([
        fetchProducts(1, 100),
        fetchCategories(1, 50),
      ]);

      // Protected data (only if token exists)
      if (token) {
        await Promise.all([
          apiCall('/staff').then(res => {
            setStaff(res.staff);
          }),
          fetchOrders(1, 10),
          fetchExpenses(1, 10),
          fetchInventory(1, 10),
          fetchSuppliers(1, 10),
        ]);
      }
    } catch (err) {
      console.error('Initial fetch error:', err);
    }
  };

  useEffect(() => {
    // Sync if state is empty but localStorage has it (failsafe)
    if (!token && localStorage.getItem('token')) {
      setToken(localStorage.getItem('token'));
    }
    if (!user && localStorage.getItem('user')) {
      setUser(JSON.parse(localStorage.getItem('user')!));
    }
  }, []);

  useEffect(() => {
    fetchAll();
  }, [token]);

  // Real-time Notifications Listener (Global for Badge Count)
  useEffect(() => {
    if (!user || !token) {
      setUnreadCount(0);
      return;
    }

    const notificationsRef = collection(db, 'notifications');
    const q = query(notificationsRef, where('read', '==', false));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setUnreadCount(snapshot.size);
    }, (error) => {
      console.error('Notification count listener error:', error);
    });

    return () => unsubscribe();
  }, [user, token]);

  // Track low stock items already notified in this session to prevent spam
  const notifiedLowStock = React.useRef<Set<string>>(new Set());

  // Handle Low Stock Notifications (Frontend Logic)
  useEffect(() => {
    if (!user) return;
    if (inventory.length === 0) return;

    const lowStockItems = inventory.filter(i => (i.status === 'low_stock' || i.status === 'out_of_stock'));

    lowStockItems.forEach(item => {
      if (!notifiedLowStock.current.has(item.id)) {
        addNotification({
          title: 'Low Stock Alert',
          message: `${item.name} is running low (${item.quantity} ${item.unit} left). Please restock soon.`,
          type: 'warning',
          targetRole: 'admin'
        });
        notifiedLowStock.current.add(item.id);
      }
    });

    notifiedLowStock.current.forEach(id => {
      if (!lowStockItems.find(i => i.id === id)) {
        notifiedLowStock.current.delete(id);
      }
    });
  }, [inventory, user]);

  // CRUD Actions
  const addProduct = async (data: any) => {
    await apiCall('/products', { method: 'POST', body: JSON.stringify(data) });
    fetchAll();
    toast.success('Menu item added');
  };

  const updateProduct = async (id: string, data: any) => {
    await apiCall(`/products/${id}`, { method: 'PUT', body: JSON.stringify(data) });
    fetchAll();
    toast.success('Menu item updated');
  };

  const deleteProduct = async (id: string) => {
    await apiCall(`/products/${id}`, { method: 'DELETE' });
    fetchAll();
  };


  const addCategory = async (data: any) => {
    await apiCall('/products/categories', { method: 'POST', body: JSON.stringify(data) });
    fetchAll();
    toast.success('Category added');
  };

  const updateCategory = async (id: string, data: any) => {
    await apiCall(`/products/categories/${id}`, { method: 'PUT', body: JSON.stringify(data) });
    fetchAll();
    toast.success('Category updated');
  };

  const deleteCategory = async (id: string) => {
    await apiCall(`/products/categories/${id}`, { method: 'DELETE' });
    fetchAll();
    toast.success('Category deleted');
  };

  const addOrder = async (data: any) => {
    const res = await apiCall('/orders', { method: 'POST', body: JSON.stringify(data) });

    const normalizedOrder = {
      ...res.order,
      createdAt: res.order.created_at || res.order.createdAt,
      customerName: res.order.customer_name || res.order.customerName,
      paymentMethod: res.order.payment_method || res.order.paymentMethod,
      paymentStatus: res.order.payment_status || res.order.paymentStatus,
      items: (res.order.items || []).map((i: any) => ({
        ...i,
        productId: i.product_id || i.productId,
        productName: i.product_name || i.productName || i.name
      }))
    };

    // Trigger Notification (Non-blocking)
    addNotification({
      title: 'New Order Received',
      message: `Order #${normalizedOrder.id} for ${normalizedOrder.customerName || 'Walk-in'} has been placed.`,
      type: 'info',
      targetRole: 'staff'
    });

    fetchAll();
    return normalizedOrder;
  };

  const updateOrderStatus = async (id: string, status: string) => {
    await apiCall(`/orders/${id}/status`, { method: 'PUT', body: JSON.stringify({ status }) });

    // Trigger Notification
    addNotification({
      title: 'Order Status Updated',
      message: `Order #${id} is now ${status}.`,
      type: status === 'completed' ? 'success' : 'info',
      targetRole: 'staff'
    });

    fetchAll();
    toast.success(`Order marked as ${status}`);
  };

  const processPayment = async (id: string, method: string) => {
    await apiCall(`/orders/${id}/pay`, { method: 'PUT', body: JSON.stringify({ paymentMethod: method }) });

    // Trigger Notification
    addNotification({
      title: 'Payment Processed',
      message: `Payment for Order #${id} has been received via ${method}.`,
      type: 'success',
      targetRole: 'admin'
    });

    fetchAll();
    toast.success('Payment processed');
  };

  const addInventoryItem = async (data: any) => {
    await apiCall('/inventory', { method: 'POST', body: JSON.stringify(data) });
    fetchAll();
    toast.success('Inventory item added');
  };

  const updateInventoryItem = async (id: string, data: any) => {
    await apiCall(`/inventory/${id}`, { method: 'PUT', body: JSON.stringify(data) });
    fetchAll();
    toast.success('Inventory updated');
  };

  const deleteInventoryItem = async (id: string) => {
    await apiCall(`/inventory/${id}`, { method: 'DELETE' });
    fetchAll();
  };

  const addSupplier = async (data: any) => {
    await apiCall('/suppliers', { method: 'POST', body: JSON.stringify(data) });
    fetchAll();
    toast.success('Supplier added');
  };

  const updateSupplier = async (id: string, data: any) => {
    await apiCall(`/suppliers/${id}`, { method: 'PUT', body: JSON.stringify(data) });
    fetchAll();
    toast.success('Supplier updated');
  };

  const deleteSupplier = async (id: string) => {
    await apiCall(`/suppliers/${id}`, { method: 'DELETE' });
    fetchAll();
    toast.success('Supplier removed');
  };

  const addExpense = async (data: any) => {
    await apiCall('/expenses', { method: 'POST', body: JSON.stringify(data) });
    fetchAll();
    toast.success('Expense recorded successfully');
  };

  const updateExpense = async (id: string, data: any) => {
    await apiCall(`/expenses/${id}`, { method: 'PUT', body: JSON.stringify(data) });
    fetchAll();
    toast.success('Expense updated successfully');
  };

  const deleteExpense = async (id: string) => {
    await apiCall(`/expenses/${id}`, { method: 'DELETE' });
    fetchAll();
    toast.success('Expense deleted');
  };

  const addStaff = async (data: any) => {
    await apiCall('/auth/register', { method: 'POST', body: JSON.stringify(data) });
    fetchAll();
    toast.success('Staff member added');
  };

  const updateStaff = async (id: string, data: any) => {
    await apiCall(`/staff/${id}`, { method: 'PUT', body: JSON.stringify(data) });
    fetchAll();
    toast.success('Team member updated');
  };

  const toggleStaffStatus = async (id: string, targetRole: string = 'staff') => {
    const res = await apiCall(`/staff/${id}/toggle?targetRole=${targetRole}`, { method: 'PATCH' });
    fetchAll();
    toast.success(res.message);
  };

  const hardDeleteStaff = async (id: string) => {
    await apiCall(`/staff/${id}`, { method: 'DELETE' });
    fetchAll();
    toast.success('Staff member removed permanently');
  };

  // Analytics
  const getStats = async (period: string = 'today', startDate?: string, endDate?: string, page: number = 1, limit: number = 10) => {
    let url = `/analytics/stats?period=${period}&page=${page}&limit=${limit}`;
    if (startDate && endDate) {
      url += `&startDate=${startDate}&endDate=${endDate}`;
    }
    const data = await apiCall(url);
    return data;
  };

  const getOverallStats = async () => {
    return await apiCall('/analytics/overall');
  };


  // Cart Logic (Shared)
  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { product, quantity: 1 }];
    });
    toast.success(`${product.name} added to cart`);
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev => prev.map(item => item.product.id === productId ? { ...item, quantity } : item));
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);
  const lowStockCount = inventory.filter(i => i.status === 'low_stock' || i.status === 'out_of_stock').length;

  const changePassword = async (current: string, next: string) => {
    try {
      await apiCall('/auth/change-password', {
        method: 'PUT',
        body: JSON.stringify({ currentPassword: current, newPassword: next })
      });
      toast.success('Password updated successfully');
    } catch (error: any) {
      toast.error(error.message || 'Failed to update password');
      throw error;
    }
  };

  return (
    <AppContext.Provider value={{
      user, token, login, logout, changePassword,
      categories, products, orders, inventory, staff,
      addProduct, updateProduct, deleteProduct,
      addCategory, updateCategory, deleteCategory,
      addOrder, updateOrderStatus, processPayment,
      addInventoryItem, updateInventoryItem, deleteInventoryItem,
      addSupplier, updateSupplier, deleteSupplier,
      addExpense, updateExpense, deleteExpense,
      addStaff, updateStaff, toggleStaffStatus, hardDeleteStaff,
      cart, addToCart, removeFromCart, updateCartQuantity, clearCart, cartTotal, cartCount,
      getStats, getOverallStats,
      lowStockCount, unreadCount,
      suppliers, expenses,
      pagination, formatOrderId,
      fetchOrders, fetchInventory, fetchSuppliers, fetchExpenses, fetchCategories, fetchProducts
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) throw new Error('useApp must be used within an AppProvider');
  return context;
};
