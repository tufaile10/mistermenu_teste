import { useMemo, useState } from 'react'
import type { CartItem, CustomizationSelection, Product } from '../types'

const createLineId = () => {
  const random =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : `line-${Date.now()}-${Math.random().toString(16).slice(2)}`
  return random
}

const isSameCustomization = (a?: CustomizationSelection, b?: CustomizationSelection) => {
  if (!a && !b) return true
  if (!a || !b) return false
  if (a.notes !== b.notes) return false
  if (a.priceAdjustment !== b.priceAdjustment) return false
  if (a.fields.length !== b.fields.length) return false
  return a.fields.every((field, index) => {
    const other = b.fields[index]
    return field.label === other.label && field.value === other.value
  })
}

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([])

  const addItem = (product: Product, unitPrice: number, customization?: CustomizationSelection) => {
    setItems((prev) => {
      const existing = prev.find(
        (item) =>
          item.product.id === product.id &&
          item.unitPrice === unitPrice &&
          isSameCustomization(item.customization, customization),
      )
      if (existing) {
        return prev.map((item) =>
          item.lineId === existing.lineId ? { ...item, quantity: item.quantity + 1 } : item,
        )
      }
      return [...prev, { lineId: createLineId(), product, customization, unitPrice, quantity: 1 }]
    })
  }

  const updateQuantity = (lineId: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) => (item.lineId === lineId ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0),
    )
  }

  const removeItem = (lineId: string) => {
    setItems((prev) => prev.filter((item) => item.lineId !== lineId))
  }

  const clearCart = () => setItems([])

  const summary = useMemo(() => {
    const totalItems = items.reduce((acc, item) => acc + item.quantity, 0)
    const total = items.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0)
    return { totalItems, total }
  }, [items])

  return {
    items,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    summary,
  }
}
