import type { CartItem, OrderCustomerInfo } from '../../types'
import { formatCurrency } from '../../utils/currency'
import { useMemo, useState } from 'react'

interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
  items: CartItem[]
  onUpdateQuantity: (lineId: string, delta: number) => void
  onRemove: (lineId: string) => void
  onSubmit: (info: OrderCustomerInfo) => void
}

export function CartDrawer({ isOpen, onClose, items, onUpdateQuantity, onRemove, onSubmit }: CartDrawerProps) {
  const [customerInfo, setCustomerInfo] = useState<OrderCustomerInfo>({
    name: '',
    phone: '',
    address: '',
    notes: '',
  })
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  const total = useMemo(() => items.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0), [items])

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!items.length) return
    onSubmit(customerInfo)
    setSuccessMessage('Pedido simulado com sucesso! Confira o console para ver a mensagem enviada.')
  }

  return (
    <div
      className={`fixed inset-0 z-50 flex ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'} transition-all`}
      aria-hidden={!isOpen}
    >
      <div
        className={`flex-1 bg-black/30 transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
      />
      <aside
        className={`relative flex h-full w-full max-w-md transform flex-col overflow-y-auto bg-white p-6 shadow-2xl transition-transform ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-widest text-black/50">Resumo do pedido</p>
            <h2 className="font-display text-2xl text-brand-secondary">Seu carrinho</h2>
          </div>
          <button onClick={onClose} className="rounded-full border border-black/10 p-2">
            ✕
          </button>
        </div>

        <div className="mt-6 space-y-4">
          {items.length === 0 ? (
            <p className="text-sm text-black/50">Nenhum item adicionado ainda.</p>
          ) : (
            items.map((item) => (
              <div key={item.lineId} className="space-y-3 rounded-xl border border-black/5 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-brand-secondary">{item.product.name}</p>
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
                    <button
                      onClick={() => onRemove(item.lineId)}
                      className="rounded-full border border-red-200 px-2 py-1 text-xs text-red-500"
                    >
                      Remover
                    </button>
                  </div>
                </div>
                {item.customization && (
                  <ul className="space-y-1 rounded-2xl bg-black/5 p-3 text-xs text-black/60">
                    {item.customization.fields.map((field) => (
                      <li key={`${item.lineId}-${field.label}`}>
                        <span className="font-semibold">{field.label}:</span> {field.value}
                      </li>
                    ))}
                    {item.customization.notes && <li>Obs.: {item.customization.notes}</li>}
                    {typeof item.customization.priceAdjustment === 'number' && item.customization.priceAdjustment !== 0 && (
                      <li>
                        Ajuste: {item.customization.priceAdjustment > 0 ? '+' : '-'}
                        {formatCurrency(Math.abs(item.customization.priceAdjustment))}
                      </li>
                    )}
                  </ul>
                )}
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="flex items-center justify-between border-t border-black/5 pt-4">
              <span className="text-sm font-medium text-black/60">Total</span>
              <span className="font-display text-2xl text-brand-secondary">{formatCurrency(total)}</span>
            </div>

            <div className="space-y-3">
              <label className="flex flex-col gap-1 text-sm text-black/70">
                Nome do cliente
                <input
                  type="text"
                  value={customerInfo.name}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                  className="rounded-xl border border-black/10 px-3 py-2"
                  required
                />
              </label>
              <label className="flex flex-col gap-1 text-sm text-black/70">
                Telefone (WhatsApp)
                <input
                  type="tel"
                  value={customerInfo.phone}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                  className="rounded-xl border border-black/10 px-3 py-2"
                  required
                />
              </label>
              <label className="flex flex-col gap-1 text-sm text-black/70">
                Endereço para entrega
                <textarea
                  value={customerInfo.address}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })}
                  className="min-h-20 rounded-xl border border-black/10 px-3 py-2"
                  required
                />
              </label>
              <label className="flex flex-col gap-1 text-sm text-black/70">
                Observações
                <textarea
                  value={customerInfo.notes}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, notes: e.target.value })}
                  className="min-h-20 rounded-xl border border-black/10 px-3 py-2"
                  placeholder="Ponto de referência, alergias, forma de pagamento..."
                />
              </label>
            </div>

            <button
              type="submit"
              className="w-full rounded-2xl bg-brand-primary py-3 font-semibold text-white shadow-soft transition hover:bg-brand-primary/90"
            >
              Enviar pedido pelo WhatsApp
            </button>
            {/* Futuro: aqui será feita a integração com WhatsApp + n8n + Supabase para registrar o pedido. */}

            {successMessage && <p className="text-sm text-brand-primary">{successMessage}</p>}
          </form>
        )}
      </aside>
    </div>
  )
}
