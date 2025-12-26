import type { Product } from '../../types'
import { formatCurrency } from '../../utils/currency'

interface ProductCardProps {
  product: Product
  onAdd: (product: Product) => void
  onCustomize: (product: Product) => void
}

export function ProductCard({ product, onAdd, onCustomize }: ProductCardProps) {
  const hasCustomization = Boolean(product.customization)
  return (
    <article className="glass-panel flex flex-col rounded-2xl p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-lg text-brand-secondary">{product.name}</h3>
          <p className="text-sm text-black/60">{product.description}</p>
        </div>
        {product.badge && (
          <span className="rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold text-brand-primary">
            {product.badge}
          </span>
        )}
      </div>
      <div className="mt-4 flex items-center justify-between">
        <span className="font-display text-xl text-brand-secondary">{formatCurrency(product.price)}</span>
        <button
          onClick={() => (hasCustomization ? onCustomize(product) : onAdd(product))}
          className="rounded-full bg-brand-primary px-4 py-2 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-primary/90"
        >
          {hasCustomization ? 'Personalizar' : 'Adicionar'}
        </button>
      </div>
    </article>
  )
}
