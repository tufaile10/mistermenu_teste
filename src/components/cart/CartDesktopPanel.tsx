import type { CartItem } from '../../types'
import { formatCurrency } from '../../utils/currency'

interface CartDesktopPanelProps {
  items: CartItem[]
  onUpdateQuantity: (lineId: string, delta: number) => void
  onRemove: (lineId: string) => void
  onCheckout: () => void
}

export function CartDesktopPanel({ items, onUpdateQuantity, onRemove, onCheckout }: CartDesktopPanelProps) {
  const subtotal = items.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0)

  return (
    <aside className="hidden lg:block">
      <div className="sticky top-24 rounded-3xl border border-black/5 bg-white p-6 shadow-soft">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-black/40">Carrinho</p>
            <h3 className="font-display text-xl text-brand-secondary">Resumo do pedido</h3>
          </div>
          <span className="rounded-full bg-black/5 px-3 py-1 text-xs text-black/60">{items.length} itens</span>
        </div>

        {items.length === 0 ? (
          <p className="mt-6 text-sm text-black/50">Adicione itens para visualizar o resumo aqui.</p>
        ) : (
          <div className="mt-6 space-y-4">
            {items.map((item) => (
              <div key={item.lineId} className="rounded-2xl border border-black/5 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-brand-secondary">{item.product.name}</p>
                    <p className="text-xs text-black/50">{formatCurrency(item.unitPrice)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => onUpdateQuantity(item.lineId, -1)}
                      className="rounded-full border px-3 py-1 text-lg text-brand-secondary"
                      aria-label="Diminuir quantidade"
                    >
                      –
                    </button>
                    <span className="w-6 text-center font-semibold">{item.quantity}</span>
                        <button
                      onClick={() => onUpdateQuantity(item.lineId, 1)}
                      className="rounded-full border px-3 py-1 text-lg text-brand-secondary"
                      aria-label="Aumentar quantidade"
                    >
                      +
                    </button>
                  </div>
                </div>
                {item.customization && (
                  <ul className="mt-3 space-y-1 text-xs text-black/60">
                    {item.customization.fields.map((field) => (
                      <li key={`${item.lineId}-${field.label}`}>
                        <span className="font-semibold">{field.label}:</span> {field.value}
                      </li>
                    ))}
                    {item.customization.notes && <li>Obs.: {item.customization.notes}</li>}
                  </ul>
                )}
                <button
                  onClick={() => onRemove(item.lineId)}
                  className="mt-3 text-xs font-semibold text-red-500 hover:text-red-600"
                >
                  Remover
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="mt-6 border-t border-black/5 pt-4">
          <div className="flex items-center justify-between text-sm text-black/60">
            <span>Subtotal</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          <div className="mt-2 flex items-center justify-between font-display text-2xl text-brand-secondary">
            <span>Total</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          <button
            onClick={onCheckout}
            disabled={items.length === 0}
            className="mt-4 w-full rounded-2xl bg-brand-primary py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Ver detalhes do pedido
          </button>
        </div>
      </div>
    </aside>
  )
}
