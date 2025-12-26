import { useMemo, useState, useEffect } from 'react'
import type {
  DashboardCategoryState,
  DashboardMenuItem,
  DashboardOrder,
  DashboardSection,
  DashboardSettingsState,
  OrderStatus,
} from '../types'
import { restaurantConfig } from '../config/restaurantConfig'
import { mockOrders } from '../data/mockOrders'
import { Sidebar } from '../components/dashboard/Sidebar'
import { formatCurrency } from '../utils/currency'

const statusOptions: OrderStatus[] = ['Novo', 'Em preparo', 'Finalizado']

export function RestaurantDashboard() {
  const [section, setSection] = useState<DashboardSection>('orders')
  const [orders, setOrders] = useState<DashboardOrder[]>(mockOrders)
  const [selectedOrderId, setSelectedOrderId] = useState<string>(mockOrders[0]?.id ?? '')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const initialCategories: DashboardCategoryState[] = useMemo(
    () =>
      restaurantConfig.categories.map((category) => ({
        ...category,
        items: category.items.map<DashboardMenuItem>((item) => ({
          ...item,
          available: true,
        })),
      })),
    [],
  )
  const [categories, setCategories] = useState<DashboardCategoryState[]>(initialCategories)

  const [settings, setSettings] = useState<DashboardSettingsState>({
    restaurantName: restaurantConfig.restaurantName,
    logoUrl: restaurantConfig.logoUrl,
    primaryColor: restaurantConfig.primaryColor,
    whatsapp: restaurantConfig.contact.whatsapp,
    allowSiteOrders: true,
  })

  useEffect(() => {
    document.documentElement.style.setProperty('--brand-primary', settings.primaryColor)
    // Futuro: salvar essas configurações no Supabase
  }, [settings.primaryColor])

  const selectedOrder = orders.find((order) => order.id === selectedOrderId) ?? orders[0]

  const handleStatusChange = (orderId: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((order) => (order.id === orderId ? { ...order, status } : order)))
  }

  const handleAddMenuItem = (categoryId: string) => {
    const name = prompt('Nome do novo item')
    if (!name) return
    const price = Number(prompt('Preço do item', '30'))
    const description = prompt('Descrição breve', 'Descrição do prato')
    setCategories((prev) =>
      prev.map((category) =>
        category.id === categoryId
          ? {
              ...category,
              items: [
                ...category.items,
                {
                  id: `${category.id}-${Date.now()}`,
                  name,
                  description: description ?? '',
                  price: Number.isFinite(price) ? price : 0,
                  available: true,
                },
              ],
            }
          : category,
      ),
    )
    // Futuro: essas configurações serão carregadas por restaurante (multi-tenant)
  }

  const handleToggleItemAvailability = (categoryId: string, itemId: string) => {
    setCategories((prev) =>
      prev.map((category) =>
        category.id === categoryId
          ? {
              ...category,
              items: category.items.map((item) =>
                item.id === itemId ? { ...item, available: !item.available } : item,
              ),
            }
          : category,
      ),
    )
  }

  const layoutClass =
    'mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:items-start'

  return (
    <div className="min-h-screen bg-surface-muted text-brand-secondary">
      <header className="border-b border-black/5 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-black/40">Área interna</p>
            <h1 className="font-display text-2xl">{settings.restaurantName}</h1>
          </div>
          <button
            className="rounded-full border border-black/10 px-4 py-2 text-sm font-semibold text-brand-secondary lg:hidden"
            onClick={() => setSidebarOpen((prev) => !prev)}
          >
            Menu
          </button>
        </div>
      </header>

      <div className={layoutClass}>
        <div className={`${sidebarOpen ? 'flex' : 'hidden'} w-full flex-col gap-3 lg:hidden`}>
          <Sidebar
            active={section}
            onSelect={(value) => {
              setSection(value)
              setSidebarOpen(false)
            }}
          />
        </div>
        <Sidebar active={section} onSelect={setSection} />

        <section className="flex flex-1 flex-col gap-6 rounded-3xl bg-white p-4 shadow-soft">
          {section === 'orders' && (
            <OrdersPanel
              orders={orders}
              selectedOrderId={selectedOrder?.id ?? ''}
              onSelectOrder={setSelectedOrderId}
              onStatusChange={handleStatusChange}
            />
          )}

          {section === 'menu' && (
            <MenuPanel
              categories={categories}
              onAddItem={handleAddMenuItem}
              onToggleAvailability={handleToggleItemAvailability}
            />
          )}

          {section === 'settings' && (
            <SettingsPanel
              settings={settings}
              onChange={setSettings}
              ordersEnabledDescription="Defina se os clientes podem enviar pedidos pelo site."
            />
          )}
        </section>
      </div>
    </div>
  )
}

interface OrdersPanelProps {
  orders: DashboardOrder[]
  selectedOrderId: string
  onSelectOrder: (id: string) => void
  onStatusChange: (id: string, status: OrderStatus) => void
}

function OrdersPanel({ orders, selectedOrderId, onSelectOrder, onStatusChange }: OrdersPanelProps) {
  const selected = orders.find((order) => order.id === selectedOrderId) ?? orders[0]
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="space-y-3">
        <h2 className="font-display text-xl text-brand-secondary">Pedidos</h2>
        {orders.map((order) => (
          <button
            key={order.id}
            onClick={() => onSelectOrder(order.id)}
            className={`flex w-full flex-col rounded-2xl border px-4 py-3 text-left transition ${
              selected?.id === order.id ? 'border-brand-primary/40 bg-brand-primary/5' : 'border-black/5 bg-white'
            }`}
          >
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-brand-secondary">{order.id}</span>
              <span className="text-xs text-black/50">{order.time}</span>
            </div>
            <p className="text-sm text-black/70">{order.customerName}</p>
            <div className="mt-2 flex items-center justify-between">
              <span className="font-display text-lg">{formatCurrency(order.total)}</span>
              <span className="rounded-full bg-black/5 px-3 py-1 text-xs">{order.status}</span>
            </div>
          </button>
        ))}
      </div>

      {selected && (
        <div className="rounded-3xl border border-black/5 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-black/40">Detalhes</p>
              <h3 className="font-display text-xl text-brand-secondary">{selected.id}</h3>
            </div>
            <select
              value={selected.status}
              onChange={(event) => onStatusChange(selected.id, event.target.value as OrderStatus)}
              className="rounded-full border border-black/10 px-4 py-2 text-sm font-semibold"
            >
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
          <div className="mt-4 space-y-3 text-sm">
            <div className="rounded-2xl bg-black/5 p-3">
              <p className="font-semibold">{selected.customerName}</p>
              <p className="text-xs text-black/60">{selected.contact}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-black/40">Itens</p>
              <ul className="mt-2 space-y-2">
                {selected.items.map((item) => (
                  <li key={item.name} className="flex items-center justify-between text-black/80">
                    <span>
                      {item.quantity}× {item.name}
                    </span>
                    <span>{formatCurrency(item.price * item.quantity)}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t border-black/5 pt-3 text-sm text-black/70">
              <p>
                Observações:{' '}
                <span className="font-medium text-brand-secondary">{selected.notes ?? 'Nenhuma'}</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

interface MenuPanelProps {
  categories: DashboardCategoryState[]
  onAddItem: (categoryId: string) => void
  onToggleAvailability: (categoryId: string, itemId: string) => void
}

function MenuPanel({ categories, onAddItem, onToggleAvailability }: MenuPanelProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-black/40">Cardápio</p>
          <h2 className="font-display text-xl text-brand-secondary">Gerencie categorias e itens</h2>
        </div>
      </div>
      <div className="space-y-4">
        {categories.map((category) => (
          <div key={category.id} className="rounded-3xl border border-black/5 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg">{category.name}</h3>
                <p className="text-sm text-black/60">{category.description}</p>
              </div>
              <button
                onClick={() => onAddItem(category.id)}
                className="rounded-full border border-brand-primary/30 px-4 py-2 text-sm font-semibold text-brand-primary"
              >
                Adicionar item
              </button>
            </div>
            <div className="mt-4 space-y-3">
              {category.items.map((item) => (
                <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-black/5 p-3">
                  <div>
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-xs text-black/60">{item.description}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-display text-lg">{formatCurrency(item.price)}</span>
                    <label className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={item.available}
                        onChange={() => onToggleAvailability(category.id, item.id)}
                      />
                      Disponível
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

interface SettingsPanelProps {
  settings: DashboardSettingsState
  onChange: (value: DashboardSettingsState) => void
  ordersEnabledDescription?: string
}

function SettingsPanel({ settings, onChange, ordersEnabledDescription }: SettingsPanelProps) {
  return (
    <form className="space-y-4">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-black/40">Configurações</p>
        <h2 className="font-display text-xl text-brand-secondary">Ajustes gerais</h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1 text-sm text-black/70">
          Nome do restaurante
          <input
            type="text"
            value={settings.restaurantName}
            onChange={(event) => onChange({ ...settings, restaurantName: event.target.value })}
            className="rounded-2xl border border-black/10 px-3 py-2"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm text-black/70">
          URL da logo
          <input
            type="url"
            value={settings.logoUrl}
            onChange={(event) => onChange({ ...settings, logoUrl: event.target.value })}
            className="rounded-2xl border border-black/10 px-3 py-2"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm text-black/70">
          Cor primária do tema
          <input
            type="color"
            value={settings.primaryColor}
            onChange={(event) => onChange({ ...settings, primaryColor: event.target.value })}
            className="h-12 rounded-2xl border border-black/10"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm text-black/70">
          WhatsApp para pedidos
          <input
            type="tel"
            value={settings.whatsapp}
            onChange={(event) => onChange({ ...settings, whatsapp: event.target.value })}
            className="rounded-2xl border border-black/10 px-3 py-2"
          />
        </label>
      </div>

      <label className="flex items-center gap-3 rounded-2xl border border-black/5 bg-surface-muted px-4 py-3 text-sm">
        <input
          type="checkbox"
          checked={settings.allowSiteOrders}
          onChange={(event) => onChange({ ...settings, allowSiteOrders: event.target.checked })}
        />
        <div>
          <p className="font-semibold text-brand-secondary">Permitir pedidos pelo site</p>
          <p className="text-xs text-black/60">{ordersEnabledDescription}</p>
        </div>
      </label>

      <div className="rounded-2xl border border-dashed border-brand-primary/30 p-4 text-xs text-black/50">
        Futuro: salvar essas configurações no Supabase.
      </div>
    </form>
  )
}
