// Tipos para o sistema de gestão de arenas esportivas

export interface Arena {
  id: string;
  name: string;
  description?: string;
  location: string;
  phone: string;
  email: string;
  logo?: string;
  settings: ArenaSettings;
}

export interface ArenaSettings {
  currency: string;
  timezone: string;
  workingHours: {
    start: string;
    end: string;
  };
  reservationAdvanceDays: number;
  cancellationHours: number;
}

export interface Court {
  id: string;
  name: string;
  sport: string;
  capacity: number;
  hourlyRate: number;
  description?: string;
  amenities: string[];
  isActive: boolean;
  images?: string[];
}

export interface Reservation {
  id: string;
  courtId: string;
  customerId: string;
  date: string;
  startTime: string;
  endTime: string;
  duration: number; // em horas
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  paymentStatus: 'pending' | 'paid' | 'refunded';
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  document?: string;
  birthDate?: string;
  address?: Address;
  isActive: boolean;
  totalSpent: number;
  lastVisit?: string;
  createdAt: string;
}

export interface Address {
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  zipCode: string;
}

export interface Teacher {
  id: string;
  name: string;
  email: string;
  phone: string;
  specialties: string[];
  hourlyRate: number;
  availability: TeacherAvailability[];
  isActive: boolean;
  bio?: string;
  photo?: string;
  rating: number;
  totalClasses: number;
}

export interface TeacherAvailability {
  dayOfWeek: number; // 0-6 (domingo-sábado)
  startTime: string;
  endTime: string;
}

export interface Class {
  id: string;
  teacherId: string;
  courtId: string;
  name: string;
  description?: string;
  date: string;
  startTime: string;
  endTime: string;
  maxStudents: number;
  currentStudents: number;
  pricePerStudent: number;
  status: 'scheduled' | 'ongoing' | 'completed' | 'cancelled';
  students: ClassStudent[];
}

export interface ClassStudent {
  customerId: string;
  paymentStatus: 'pending' | 'paid';
  enrolledAt: string;
}

export interface Product {
  id: string;
  name: string;
  description?: string;
  category: string;
  price: number;
  cost?: number;
  stock: number;
  minStock: number;
  barcode?: string;
  image?: string;
  isActive: boolean;
}

export interface Sale {
  id: string;
  customerId?: string;
  items: SaleItem[];
  subtotal: number;
  discount: number;
  total: number;
  paymentMethod: 'cash' | 'card' | 'pix' | 'credit';
  status: 'pending' | 'completed' | 'cancelled';
  createdAt: string;
  completedAt?: string;
}

export interface SaleItem {
  productId: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Payment {
  id: string;
  type: 'reservation' | 'class' | 'sale';
  referenceId: string;
  customerId?: string;
  amount: number;
  method: 'cash' | 'card' | 'pix' | 'credit';
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  transactionId?: string;
  createdAt: string;
  completedAt?: string;
}

export interface DashboardStats {
  todayRevenue: number;
  monthRevenue: number;
  activeReservations: number;
  occupancyRate: number;
  pendingPayments: number;
  lowStockItems: number;
}

export interface TimeSlot {
  time: string;
  isAvailable: boolean;
  reservationId?: string;
  customerName?: string;
}