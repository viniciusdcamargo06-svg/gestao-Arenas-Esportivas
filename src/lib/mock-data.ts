// Dados mock para demonstração do sistema

import { Arena, Court, Customer, Reservation, Teacher, Product, DashboardStats } from './types';

export const mockArena: Arena = {
  id: '1',
  name: 'Arena Champions',
  description: 'A melhor arena esportiva da cidade',
  location: 'Rua das Quadras, 123 - Centro',
  phone: '(11) 99999-9999',
  email: 'contato@arenachampions.com',
  logo: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=200&fit=crop',
  settings: {
    currency: 'BRL',
    timezone: 'America/Sao_Paulo',
    workingHours: {
      start: '06:00',
      end: '23:00'
    },
    reservationAdvanceDays: 30,
    cancellationHours: 24
  }
};

export const mockCourts: Court[] = [
  {
    id: '1',
    name: 'Quadra 1 - Futebol',
    sport: 'Futebol',
    capacity: 14,
    hourlyRate: 120,
    description: 'Quadra oficial de futebol society com grama sintética',
    amenities: ['Grama Sintética', 'Iluminação LED', 'Vestiário', 'Chuveiro'],
    isActive: true,
    images: ['https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=300&fit=crop']
  },
  {
    id: '2',
    name: 'Quadra 2 - Vôlei',
    sport: 'Vôlei',
    capacity: 12,
    hourlyRate: 80,
    description: 'Quadra de vôlei com piso oficial e rede regulamentada',
    amenities: ['Piso Oficial', 'Rede Regulamentada', 'Iluminação', 'Arquibancada'],
    isActive: true,
    images: ['https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=400&h=300&fit=crop']
  },
  {
    id: '3',
    name: 'Quadra 3 - Basquete',
    sport: 'Basquete',
    capacity: 10,
    hourlyRate: 100,
    description: 'Quadra de basquete com tabelas oficiais NBA',
    amenities: ['Tabelas NBA', 'Piso de Madeira', 'Iluminação Profissional', 'Som Ambiente'],
    isActive: true,
    images: ['https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&h=300&fit=crop']
  }
];

export const mockCustomers: Customer[] = [
  {
    id: '1',
    name: 'João Silva',
    email: 'joao@email.com',
    phone: '(11) 98765-4321',
    document: '123.456.789-00',
    isActive: true,
    totalSpent: 2400,
    lastVisit: '2024-01-15',
    createdAt: '2023-06-15'
  },
  {
    id: '2',
    name: 'Maria Santos',
    email: 'maria@email.com',
    phone: '(11) 97654-3210',
    document: '987.654.321-00',
    isActive: true,
    totalSpent: 1800,
    lastVisit: '2024-01-14',
    createdAt: '2023-08-20'
  },
  {
    id: '3',
    name: 'Pedro Costa',
    email: 'pedro@email.com',
    phone: '(11) 96543-2109',
    isActive: true,
    totalSpent: 3200,
    lastVisit: '2024-01-16',
    createdAt: '2023-05-10'
  }
];

// Datas fixas para evitar hydration mismatch
const FIXED_DATE_BASE = '2024-01-20';
const FIXED_DATE_TOMORROW = '2024-01-21';

export const mockReservations: Reservation[] = [
  {
    id: '1',
    courtId: '1',
    customerId: '1',
    date: FIXED_DATE_BASE,
    startTime: '14:00',
    endTime: '16:00',
    duration: 2,
    totalAmount: 240,
    status: 'confirmed',
    paymentStatus: 'paid',
    notes: 'Pelada dos amigos',
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-15T10:30:00Z'
  },
  {
    id: '2',
    courtId: '2',
    customerId: '2',
    date: FIXED_DATE_BASE,
    startTime: '18:00',
    endTime: '19:00',
    duration: 1,
    totalAmount: 80,
    status: 'confirmed',
    paymentStatus: 'pending',
    createdAt: '2024-01-16T14:20:00Z',
    updatedAt: '2024-01-16T14:20:00Z'
  },
  {
    id: '3',
    courtId: '3',
    customerId: '3',
    date: FIXED_DATE_TOMORROW,
    startTime: '20:00',
    endTime: '22:00',
    duration: 2,
    totalAmount: 200,
    status: 'pending',
    paymentStatus: 'pending',
    notes: 'Treino de basquete',
    createdAt: '2024-01-17T09:15:00Z',
    updatedAt: '2024-01-17T09:15:00Z'
  }
];

export const mockTeachers: Teacher[] = [
  {
    id: '1',
    name: 'Carlos Técnico',
    email: 'carlos@email.com',
    phone: '(11) 95432-1098',
    specialties: ['Futebol', 'Futsal'],
    hourlyRate: 80,
    availability: [
      { dayOfWeek: 1, startTime: '08:00', endTime: '12:00' },
      { dayOfWeek: 3, startTime: '14:00', endTime: '18:00' },
      { dayOfWeek: 5, startTime: '08:00', endTime: '12:00' }
    ],
    isActive: true,
    bio: 'Ex-jogador profissional com 15 anos de experiência em ensino',
    rating: 4.8,
    totalClasses: 245
  },
  {
    id: '2',
    name: 'Ana Vôlei',
    email: 'ana@email.com',
    phone: '(11) 94321-0987',
    specialties: ['Vôlei', 'Beach Tennis'],
    hourlyRate: 70,
    availability: [
      { dayOfWeek: 2, startTime: '16:00', endTime: '20:00' },
      { dayOfWeek: 4, startTime: '16:00', endTime: '20:00' },
      { dayOfWeek: 6, startTime: '09:00', endTime: '13:00' }
    ],
    isActive: true,
    bio: 'Campeã estadual de vôlei, especialista em iniciação esportiva',
    rating: 4.9,
    totalClasses: 189
  }
];

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Água Mineral 500ml',
    category: 'Bebidas',
    price: 3.50,
    cost: 1.20,
    stock: 48,
    minStock: 20,
    barcode: '7891234567890',
    isActive: true
  },
  {
    id: '2',
    name: 'Energético Red Bull',
    category: 'Bebidas',
    price: 8.90,
    cost: 4.50,
    stock: 12,
    minStock: 15,
    barcode: '7891234567891',
    isActive: true
  },
  {
    id: '3',
    name: 'Barra de Cereal',
    category: 'Lanches',
    price: 4.50,
    cost: 2.00,
    stock: 25,
    minStock: 10,
    barcode: '7891234567892',
    isActive: true
  },
  {
    id: '4',
    name: 'Isotônico Gatorade',
    category: 'Bebidas',
    price: 6.50,
    cost: 3.20,
    stock: 8,
    minStock: 15,
    barcode: '7891234567893',
    isActive: true
  }
];

export const mockDashboardStats: DashboardStats = {
  todayRevenue: 1240.50,
  monthRevenue: 18750.00,
  activeReservations: 12,
  occupancyRate: 78.5,
  pendingPayments: 3,
  lowStockItems: 2
};

// Função para gerar horários disponíveis
export const generateTimeSlots = (startHour: number = 6, endHour: number = 23) => {
  const slots = [];
  for (let hour = startHour; hour < endHour; hour++) {
    slots.push(`${hour.toString().padStart(2, '0')}:00`);
    slots.push(`${hour.toString().padStart(2, '0')}:30`);
  }
  return slots;
};

// Função para formatar moeda
export const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(value);
};

// Função para formatar data - usando data fixa para evitar hydration mismatch
export const formatDate = (date: string) => {
  // Usar data fixa para evitar diferenças entre servidor e cliente
  const fixedDate = new Date(date + 'T12:00:00.000Z');
  return new Intl.DateTimeFormat('pt-BR', {
    timeZone: 'UTC'
  }).format(fixedDate);
};

// Função para formatar horário
export const formatTime = (time: string) => {
  return time.slice(0, 5);
};