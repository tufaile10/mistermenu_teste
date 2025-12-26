import { useMemo, useState } from 'react'
import { restaurantConfig } from '../config/restaurantConfig'
import { Header } from '../components/layout/Header'
import { Footer } from '../components/layout/Footer'
import { WelcomeSection } from '../components/hero/WelcomeSection'
import { CategoryTabs } from '../components/menu/CategoryTabs'
import { ProductCard } from '../components/menu/ProductCard'
import { CartBar } from '../components/cart/CartBar'
import { CartDrawer } from '../components/cart/CartDrawer'
import { OrderSummary } from '../components/cart/OrderSummary'
import { useCart } from '../hooks/useCart'
import type { CustomizationSelection, OrderCustomerInfo, Product } from '../types'
import { formatCurrency } from '../utils/currency'
import { CustomizationModal } from '../components/menu/CustomizationModal'
import { CartDesktopPanel } from '../components/cart/CartDesktopPanel'

export function PublicMenu() {
  const { restaurantName, logoUrl, highlights, categories, contact } = restaurantConfig
  const [activeCategory, setActiveCategory] = useState(categories[0]?.id ?? '')
  const cart = useCart()
  const [isCartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const [customizingProduct, setCustomizingProduct] = useState<Product | null>(null)
  const [isCustomizationOpen, setCustomizationOpen] = useState(false)

  const activeItems = useMemo(() => categories.find((cat) => cat.id === activeCategory)?.items ?? [], [activeCategory])

  const handleAddProduct = (product: Product, customization?: CustomizationSelection, unitPrice?: number) => {
    cart.addItem(product, unitPrice ?? product.price, customization)
    setCartOpen(false)
  }

  const handleCustomizeProduct = (product: Product) => {
    setCustomizingProduct(product)
    setCustomizationOpen(true)
  }

  const handleCustomizationConfirm = ({ selection, unitPrice }: { selection: CustomizationSelection; unitPrice: number }) => {
    if (!customizingProduct) return
    cart.addItem(customizingProduct, unitPrice, selection)
    setCustomizationOpen(false)
    setCustomizingProduct(null)
    setToast('Item personalizado adicionado ao carrinho!')
    setTimeout(() => setToast(null), 4000)
  }

  const handleSubmitOrder = (info: OrderCustomerInfo) => {
    const orderLines = cart.items
      .map((item) => {
        const base = `${item.quantity}x ${item.product.name} - ${formatCurrency(item.unitPrice * item.quantity)}`
        if (!item.customization) return base
        const customizationLines = item.customization.fields.map((field) => `• ${field.label}: ${field.value}`).join('\n')
        const notesLine = item.customization.notes ? `\n• Obs.: ${item.customization.notes}` : ''
        const adjustmentLine =
          typeof item.customization.priceAdjustment === 'number' && item.customization.priceAdjustment !== 0
            ? `\n• Ajuste: ${formatCurrency(item.customization.priceAdjustment)}`
            : ''
        return `${base}\n${customizationLines}${notesLine}${adjustmentLine}`
      })
      .join('\n')

    const message = [
      `Novo pedido - ${restaurantName}`,
      '',
      'Itens:',
      orderLines,
      '',
      `Total: ${formatCurrency(cart.summary.total)}`,
      '',
      `Cliente: ${info.name}`,
      `Telefone: ${info.phone}`,
      `Endereço: ${info.address}`,
      `Observações: ${info.notes || 'Nenhuma'}`,
      '',
      'Futuro: integrar com WhatsApp + n8n + Supabase',
    ]
      .filter(Boolean)
      .join('\n')

    const encoded = encodeURIComponent(message)
    const whatsappLink = `https://wa.me/5517999999999?text=${encoded}`

    window.open(whatsappLink, '_blank', 'noopener')
    console.log('Mensagem para WhatsApp:', message)
    setToast('Redirecionando para o WhatsApp com seu pedido...')
    cart.clearCart()
  }

  const handleCheckoutFromDesktop = () => {
    setCartOpen(true)
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface-muted text-brand-secondary">
      <Header name={restaurantName} logoUrl={logoUrl} highlights={highlights} />

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:items-start">
        <div className="flex-1 space-y-6">
          <WelcomeSection />

          <section className="space-y-4 rounded-3xl bg-white p-4 shadow-soft sm:p-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-black/40">Cardápio</p>
                <h2 className="font-display text-2xl text-brand-secondary">Monte seu pedido</h2>
              </div>
              <p className="text-sm text-black/50">{contact.address}</p>
            </div>

            <CategoryTabs
              categories={categories.map(({ id, name }) => ({ id, name }))}
              activeCategory={activeCategory}
              onSelect={setActiveCategory}
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {activeItems.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAdd={(p) => handleAddProduct(p)}
                  onCustomize={handleCustomizeProduct}
                />
              ))}
            </div>
          </section>

          <section className="gap-6 sm:grid sm:grid-cols-2">
            <OrderSummary items={cart.items} />
            <div className="mt-6 rounded-3xl border border-black/5 bg-white p-6 shadow-soft sm:mt-0">
              <p className="text-xs uppercase tracking-[0.3em] text-black/40">Contato</p>
              <h3 className="font-display text-lg text-brand-secondary">Finalize com a nossa equipe</h3>
              <p className="mt-2 text-sm text-black/60">
                Ao finalizar pela barra do carrinho, montamos a mensagem e você envia direto pelo WhatsApp{' '}
                <strong>{contact.whatsapp}</strong>.
              </p>
            </div>
          </section>
        </div>

        <CartDesktopPanel
          items={cart.items}
          onUpdateQuantity={cart.updateQuantity}
          onRemove={cart.removeItem}
          onCheckout={handleCheckoutFromDesktop}
        />

        {toast && (
          <div className="fixed bottom-24 left-1/2 z-50 w-[90%] max-w-md -translate-x-1/2 rounded-2xl bg-brand-secondary px-4 py-3 text-center text-sm text-white shadow-soft sm:bottom-10">
            {toast}
            <button className="ml-3 text-xs underline" onClick={() => setToast(null)}>
              fechar
            </button>
          </div>
        )}
      </main>

      <Footer />

      <CartBar items={cart.items} onOpen={() => setCartOpen(true)} />
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setCartOpen(false)}
        items={cart.items}
        onUpdateQuantity={cart.updateQuantity}
        onRemove={cart.removeItem}
        onSubmit={handleSubmitOrder}
      />

      <CustomizationModal
        product={customizingProduct}
        isOpen={isCustomizationOpen}
        onClose={() => {
          setCustomizationOpen(false)
          setCustomizingProduct(null)
        }}
        onConfirm={handleCustomizationConfirm}
      />
    </div>
  )
}
