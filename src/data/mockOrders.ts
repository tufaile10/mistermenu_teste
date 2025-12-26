import type { DashboardOrder } from '../types'

export const mockOrders: DashboardOrder[] = [
  {
    id: '#1243',
    customerName: 'Marina Silva',
    total: 128,
    status: 'Novo',
    time: '18:42',
    contact: '+55 11 98888-7766',
    items: [
      { name: 'Burger Clássico', quantity: 1, price: 32 },
      { name: 'Temaki Spicy Tuna', quantity: 1, price: 34 },
      { name: 'Margherita Premium', quantity: 1, price: 62 },
    ],
    notes: 'Sem cebola no lanche, entregar na portaria',
  },
  {
    id: '#1242',
    customerName: 'Lucas Pereira',
    total: 58,
    status: 'Em preparo',
    time: '18:20',
    contact: '+55 11 97777-2233',
    items: [{ name: 'Calabresa Artesanal', quantity: 1, price: 58 }],
  },
  {
    id: '#1241',
    customerName: 'Ana Costa',
    total: 84,
    status: 'Finalizado',
    time: '17:55',
    contact: '+55 11 96666-9988',
    items: [{ name: 'Combo Fresh', quantity: 1, price: 84 }],
  },
]
