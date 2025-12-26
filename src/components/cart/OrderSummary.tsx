import type { CartItem } from '../../types'
import { formatCurrency } from '../../utils/currency'

interface OrderSummaryProps {
  items: CartItem[]
}

export function OrderSummary({ items }: OrderSummaryProps) {
  const subtotal = items.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0)

  return (
    <section className="rounded-3xl border border-black/5 bg-white p-6 shadow-soft">
      <h3 className="font-display text-lg text-brand-secondary">Resumo</h3>
      <div className="mt-4 space-y-2 text-sm text-black/70">
        {items.map((item) => (
          <div key={item.lineId} className="flex justify-between">
            <span>
              {item.product.name} × {item.quantity}
            </span>
            <span>{formatCurrency(item.unitPrice * item.quantity)}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 border-t border-black/5 pt-4">
        <div className="flex justify-between text-sm text-black/60">
          <span>Subtotal</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>
        <div className="mt-2 flex justify-between text-base font-semibold text-brand-secondary">
          <span>Total</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>
      </div>
    </section>
  )
}
