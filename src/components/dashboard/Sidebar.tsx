import type { DashboardSection } from '../../types'

interface SidebarProps {
  active: DashboardSection
  onSelect: (section: DashboardSection) => void
}

const NAV_ITEMS: { id: DashboardSection; label: string; icon: string }[] = [
  { id: 'orders', label: 'Pedidos', icon: '📦' },
  { id: 'menu', label: 'Cardápio', icon: '🍽️' },
  { id: 'settings', label: 'Configurações', icon: '⚙️' },
]

export function Sidebar({ active, onSelect }: SidebarProps) {
  return (
    <aside className="hidden w-60 flex-shrink-0 flex-col gap-3 rounded-3xl border border-black/5 bg-white p-4 shadow-soft lg:flex">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-black/40">Dashboard</p>
        <h2 className="font-display text-xl text-brand-secondary">Restaurante Teste</h2>
      </div>
      <nav className="space-y-2">
        {NAV_ITEMS.map((item) => {
          const isActive = item.id === active
          return (
            <button
              key={item.id}
              onClick={() => onSelect(item.id)}
              className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-semibold transition ${
                isActive ? 'bg-brand-primary text-white shadow-soft' : 'border border-black/5 text-brand-secondary'
              }`}
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          )
        })}
      </nav>
    </aside>
  )
}
