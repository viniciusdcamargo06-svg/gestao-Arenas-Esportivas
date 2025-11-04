'use client';

import { useState } from 'react';
import { Calendar, Clock, Users, DollarSign, TrendingUp, AlertTriangle, Plus, Search, Filter } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockDashboardStats, mockReservations, mockCourts, mockCustomers, formatCurrency, formatDate, formatTime } from '@/lib/mock-data';

export default function ArenaManagement() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');

  const stats = mockDashboardStats;
  const reservations = mockReservations;
  const courts = mockCourts;
  const customers = mockCustomers;

  // Filtrar reservações por termo de busca
  const filteredReservations = reservations.filter(reservation => {
    const customer = customers.find(c => c.id === reservation.customerId);
    const court = courts.find(c => c.id === reservation.courtId);
    return customer?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
           court?.name.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-500';
      case 'pending': return 'bg-yellow-500';
      case 'cancelled': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'refunded': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  SportZone Pro
                </h1>
                <p className="text-sm text-gray-600">Gestão Inteligente de Arenas</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700">
                <Plus className="w-4 h-4 mr-2" />
                Nova Reserva
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6 lg:w-fit lg:grid-cols-6">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="reservations">Reservas</TabsTrigger>
            <TabsTrigger value="courts">Quadras</TabsTrigger>
            <TabsTrigger value="customers">Clientes</TabsTrigger>
            <TabsTrigger value="teachers">Professores</TabsTrigger>
            <TabsTrigger value="bar">Bar/Estoque</TabsTrigger>
          </TabsList>

          {/* Dashboard */}
          <TabsContent value="dashboard" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-green-100">Receita Hoje</CardTitle>
                  <DollarSign className="h-4 w-4 text-green-200" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{formatCurrency(stats.todayRevenue)}</div>
                  <p className="text-xs text-green-200">+12% vs ontem</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white border-0">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-emerald-100">Receita Mensal</CardTitle>
                  <TrendingUp className="h-4 w-4 text-emerald-200" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{formatCurrency(stats.monthRevenue)}</div>
                  <p className="text-xs text-emerald-200">+8% vs mês anterior</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-cyan-500 to-blue-600 text-white border-0">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-cyan-100">Reservas Ativas</CardTitle>
                  <Calendar className="h-4 w-4 text-cyan-200" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.activeReservations}</div>
                  <p className="text-xs text-cyan-200">Taxa ocupação: {stats.occupancyRate}%</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-orange-500 to-red-500 text-white border-0">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-orange-100">Alertas</CardTitle>
                  <AlertTriangle className="h-4 w-4 text-orange-200" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.pendingPayments + stats.lowStockItems}</div>
                  <p className="text-xs text-orange-200">{stats.pendingPayments} pagamentos + {stats.lowStockItems} estoque baixo</p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Reservations */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Reservas Recentes
                </CardTitle>
                <CardDescription>Últimas reservas realizadas na arena</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {reservations.slice(0, 5).map((reservation) => {
                    const customer = customers.find(c => c.id === reservation.customerId);
                    const court = courts.find(c => c.id === reservation.courtId);
                    return (
                      <div key={reservation.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className={`w-3 h-3 rounded-full ${getStatusColor(reservation.status)}`}></div>
                          <div>
                            <p className="font-medium">{customer?.name}</p>
                            <p className="text-sm text-gray-600">{court?.name} • {formatDate(reservation.date)} às {formatTime(reservation.startTime)}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">{formatCurrency(reservation.totalAmount)}</p>
                          <Badge className={getPaymentStatusColor(reservation.paymentStatus)}>
                            {reservation.paymentStatus === 'paid' ? 'Pago' : 'Pendente'}
                          </Badge>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reservations */}
          <TabsContent value="reservations" className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Gestão de Reservas</h2>
                <p className="text-gray-600">Controle todas as reservas de quadras</p>
              </div>
              <div className="flex gap-2 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-80">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Buscar por cliente ou quadra..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Button variant="outline">
                  <Filter className="w-4 h-4 mr-2" />
                  Filtros
                </Button>
                <Button className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700">
                  <Plus className="w-4 h-4 mr-2" />
                  Nova Reserva
                </Button>
              </div>
            </div>

            <Card>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b">
                      <tr>
                        <th className="text-left p-4 font-medium text-gray-900">Cliente</th>
                        <th className="text-left p-4 font-medium text-gray-900">Quadra</th>
                        <th className="text-left p-4 font-medium text-gray-900">Data/Hora</th>
                        <th className="text-left p-4 font-medium text-gray-900">Duração</th>
                        <th className="text-left p-4 font-medium text-gray-900">Valor</th>
                        <th className="text-left p-4 font-medium text-gray-900">Status</th>
                        <th className="text-left p-4 font-medium text-gray-900">Pagamento</th>
                        <th className="text-left p-4 font-medium text-gray-900">Ações</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredReservations.map((reservation) => {
                        const customer = customers.find(c => c.id === reservation.customerId);
                        const court = courts.find(c => c.id === reservation.courtId);
                        return (
                          <tr key={reservation.id} className="border-b hover:bg-gray-50">
                            <td className="p-4">
                              <div>
                                <p className="font-medium">{customer?.name}</p>
                                <p className="text-sm text-gray-600">{customer?.phone}</p>
                              </div>
                            </td>
                            <td className="p-4">
                              <div>
                                <p className="font-medium">{court?.name}</p>
                                <p className="text-sm text-gray-600">{court?.sport}</p>
                              </div>
                            </td>
                            <td className="p-4">
                              <div>
                                <p className="font-medium">{formatDate(reservation.date)}</p>
                                <p className="text-sm text-gray-600">{formatTime(reservation.startTime)} - {formatTime(reservation.endTime)}</p>
                              </div>
                            </td>
                            <td className="p-4">
                              <span className="text-sm font-medium">{reservation.duration}h</span>
                            </td>
                            <td className="p-4">
                              <span className="font-medium">{formatCurrency(reservation.totalAmount)}</span>
                            </td>
                            <td className="p-4">
                              <div className="flex items-center gap-2">
                                <div className={`w-2 h-2 rounded-full ${getStatusColor(reservation.status)}`}></div>
                                <span className="text-sm capitalize">{reservation.status === 'confirmed' ? 'Confirmada' : reservation.status === 'pending' ? 'Pendente' : 'Cancelada'}</span>
                              </div>
                            </td>
                            <td className="p-4">
                              <Badge className={getPaymentStatusColor(reservation.paymentStatus)}>
                                {reservation.paymentStatus === 'paid' ? 'Pago' : 'Pendente'}
                              </Badge>
                            </td>
                            <td className="p-4">
                              <div className="flex gap-2">
                                <Button size="sm" variant="outline">Editar</Button>
                                <Button size="sm" variant="outline">Ver</Button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Courts */}
          <TabsContent value="courts" className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Gestão de Quadras</h2>
                <p className="text-gray-600">Configure e monitore suas quadras esportivas</p>
              </div>
              <Button className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700">
                <Plus className="w-4 h-4 mr-2" />
                Nova Quadra
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courts.map((court) => (
                <Card key={court.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-video bg-gradient-to-br from-emerald-100 to-teal-100 relative">
                    {court.images && court.images[0] && (
                      <img 
                        src={court.images[0]} 
                        alt={court.name}
                        className="w-full h-full object-cover"
                      />
                    )}
                    <div className="absolute top-4 right-4">
                      <Badge className={court.isActive ? 'bg-green-500' : 'bg-red-500'}>
                        {court.isActive ? 'Ativa' : 'Inativa'}
                      </Badge>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      {court.name}
                      <span className="text-lg font-bold text-emerald-600">{formatCurrency(court.hourlyRate)}/h</span>
                    </CardTitle>
                    <CardDescription>{court.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-gray-500" />
                        <span className="text-sm">Capacidade: {court.capacity} pessoas</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {court.amenities.map((amenity, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {amenity}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex gap-2 pt-2">
                        <Button size="sm" variant="outline" className="flex-1">Editar</Button>
                        <Button size="sm" variant="outline" className="flex-1">Agenda</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Customers */}
          <TabsContent value="customers" className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Gestão de Clientes</h2>
                <p className="text-gray-600">Controle sua base de clientes e histórico</p>
              </div>
              <Button className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700">
                <Plus className="w-4 h-4 mr-2" />
                Novo Cliente
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {customers.map((customer) => (
                <Card key={customer.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      {customer.name}
                      <Badge className={customer.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                        {customer.isActive ? 'Ativo' : 'Inativo'}
                      </Badge>
                    </CardTitle>
                    <CardDescription>{customer.email}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Total Gasto:</span>
                        <span className="font-bold text-emerald-600">{formatCurrency(customer.totalSpent)}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Última Visita:</span>
                        <span className="text-sm">{customer.lastVisit ? formatDate(customer.lastVisit) : 'Nunca'}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Telefone:</span>
                        <span className="text-sm">{customer.phone}</span>
                      </div>
                      <div className="flex gap-2 pt-2">
                        <Button size="sm" variant="outline" className="flex-1">Editar</Button>
                        <Button size="sm" variant="outline" className="flex-1">Histórico</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Teachers */}
          <TabsContent value="teachers" className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Gestão de Professores</h2>
                <p className="text-gray-600">Controle agenda e aulas dos professores</p>
              </div>
              <Button className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700">
                <Plus className="w-4 h-4 mr-2" />
                Novo Professor
              </Button>
            </div>

            <Card>
              <CardContent className="p-6">
                <div className="text-center py-12">
                  <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Módulo em Desenvolvimento</h3>
                  <p className="text-gray-600 mb-4">O sistema de gestão de professores será implementado no próximo módulo</p>
                  <Button variant="outline">Solicitar Implementação</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Bar/Stock */}
          <TabsContent value="bar" className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Bar & Estoque</h2>
                <p className="text-gray-600">Gestão de produtos, vendas e controle de estoque</p>
              </div>
              <Button className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700">
                <Plus className="w-4 h-4 mr-2" />
                Novo Produto
              </Button>
            </div>

            <Card>
              <CardContent className="p-6">
                <div className="text-center py-12">
                  <DollarSign className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Módulo em Desenvolvimento</h3>
                  <p className="text-gray-600 mb-4">O sistema de bar e controle de estoque será implementado no próximo módulo</p>
                  <Button variant="outline">Solicitar Implementação</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}