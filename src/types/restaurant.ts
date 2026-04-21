// Types for the restaurant management system

export type UserRole = 'admin' | 'staff';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  is_active?: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  categoryId: string;
  category_id?: string;
  available: boolean;
}

export interface RestaurantTable {
  id: string;
  number: number;
  qrCode: string;
  status: 'available' | 'occupied' | 'reserved';
  capacity: number;
}

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  notes?: string;
}

export interface Order {
  id: string;
  tableId?: string;
  tableNumber?: number;
  items: OrderItem[];
  status: 'pending' | 'preparing' | 'ready' | 'served' | 'completed' | 'cancelled';
  total: number;
  createdAt: string;
  created_at?: string;
  customerName?: string;
  customer_name?: string;
  paymentMethod?: string;
  payment_method?: string;
  paymentStatus?: 'unpaid' | 'paid';
  delivery_status?: 'pickup' | 'delivery' | 'pos';
  userId?: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  minQuantity: number;
  status: 'in_stock' | 'low_stock' | 'out_of_stock';
  supplier_id?: string;
  supplier_name?: string;
}

export interface Supplier {
  id: string;
  name: string;
  contact_name: string;
  email: string;
  phone: string;
  address: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  notes?: string;
}

export interface SalesData {
  date: string;
  revenue: number;
  orders: number;
}

export interface PaginationMetadata {
  total: number;
  pages: number;
  currentPage: number;
  limit: number;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: PaginationMetadata;
}
