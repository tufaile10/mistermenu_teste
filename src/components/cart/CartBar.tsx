import type { CartItem } from '../../types'
import { formatCurrency } from '../../utils/currency'

interface CartBarProps {
  items: CartItem[]
  onOpen: () => void
}

export function CartBar({ items, onOpen }: CartBarProps) {
  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0)
  const subtotal = items.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0)

  if (totalItems === 0) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-black/10 bg-white/95 backdrop-blur px-4 py-3 shadow-[0_-8px_30px_rgba(33,33,33,0.05)] lg:hidden">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="relative h-12 w-12 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center font-display text-lg">
            🛒
            <span className="absolute -top-1 -right-1 rounded-full bg-brand-primary px-2 py-0.5 text-xs font-bold text-white">
              {totalItems}
            </span>
          </div>
          <div>
            <p className="text-xs text-black/60">Subtotal</p>
            <p className="font-display text-lg text-brand-secondary">{formatCurrency(subtotal)}</p>
          </div>
        </div>
        <button
          onClick={onOpen}
          className="flex-1 rounded-full bg-brand-secondary py-3 text-sm font-semibold text-white shadow-soft"
        >
          Ver pedido
        </button>
      </div>
    </div>
  )
}
