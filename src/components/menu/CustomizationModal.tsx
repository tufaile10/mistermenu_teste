import { useEffect, useMemo, useState } from 'react'
import type { CustomizationSelection, Product } from '../../types'
import { formatCurrency } from '../../utils/currency'

interface CustomizationModalProps {
  product: Product | null
  isOpen: boolean
  onClose: () => void
  onConfirm: (payload: { selection: CustomizationSelection; unitPrice: number }) => void
}

type DualChoiceState = {
  first?: string
  second?: string
}

type HalfToggleState = {
  enabled: boolean
  first?: string
  second?: string
}

export function CustomizationModal({ product, isOpen, onClose, onConfirm }: CustomizationModalProps) {
  const customization = product?.customization
  const [singleChoices, setSingleChoices] = useState<Record<string, string>>({})
  const [dualChoices, setDualChoices] = useState<Record<string, DualChoiceState>>({})
  const [halfToggles, setHalfToggles] = useState<Record<string, HalfToggleState>>({})
  const [multiChoices, setMultiChoices] = useState<Record<string, string[]>>({})
  const [notes, setNotes] = useState('')

  useEffect(() => {
    if (!product || !customization) {
      setSingleChoices({})
      setDualChoices({})
      setHalfToggles({})
      setMultiChoices({})
      setNotes('')
      return
    }
    const singles: Record<string, string> = {}
    const duals: Record<string, DualChoiceState> = {}
    const halves: Record<string, HalfToggleState> = {}
    const multis: Record<string, string[]> = {}
    customization.fields.forEach((field) => {
      if (field.type === 'single_choice') {
        singles[field.id] = ''
      } else if (field.type === 'dual_choice') {
        duals[field.id] = {}
      } else if (field.type === 'half_toggle') {
        halves[field.id] = { enabled: false }
      } else if (field.type === 'multi_choice') {
        multis[field.id] = []
      }
    })
    setSingleChoices(singles)
    setDualChoices(duals)
    setHalfToggles(halves)
    setMultiChoices(multis)
    setNotes('')
  }, [product, customization])

  const basePrice = product?.price ?? 0

  const halfPriceOverride = useMemo(() => {
    if (!customization) return undefined
    for (const field of customization.fields) {
      if (field.type !== 'half_toggle') continue
      const state = halfToggles[field.id]
      if (state?.enabled && state.first && state.second) {
        const first = field.options.find((option) => option.id === state.first)
        const second = field.options.find((option) => option.id === state.second)
        if (first && second) {
          return first.price / 2 + second.price / 2
        }
      }
    }
    return undefined
  }, [customization, halfToggles])

  const unitPrice = halfPriceOverride ?? basePrice
  const priceAdjustment = unitPrice - basePrice

  const isValid = useMemo(() => {
    if (!customization?.fields.length) return true
    return customization.fields.every((field) => {
      if (field.type === 'single_choice') {
        return field.required ? Boolean(singleChoices[field.id]) : true
      }
      if (field.type === 'dual_choice') {
        const choice = dualChoices[field.id]
        if (!field.required) return true
        return Boolean(choice?.first) && Boolean(choice?.second)
      }
      if (field.type === 'half_toggle') {
        const state = halfToggles[field.id]
        if (!state?.enabled) return true
        return Boolean(state.first) && Boolean(state.second)
      }
      if (field.type === 'multi_choice') {
        const selected = multiChoices[field.id] ?? []
        if (field.min && selected.length < field.min) return false
        if (field.max && selected.length > field.max) return false
      }
      return true
    })
  }, [customization?.fields, singleChoices, dualChoices, halfToggles, multiChoices])

  if (!product || !customization) return null

  const toggleMultiOption = (fieldId: string, optionId: string, max?: number) => {
    setMultiChoices((prev) => {
      const current = prev[fieldId] ?? []
      const exists = current.includes(optionId)
      if (exists) {
        return { ...prev, [fieldId]: current.filter((id) => id !== optionId) }
      }
      if (max && current.length >= max) return prev
      return { ...prev, [fieldId]: [...current, optionId] }
    })
  }

  const handleConfirm = () => {
    if (!isValid) return
    const fields = customization.fields.flatMap((field) => {
      if (field.type === 'single_choice') {
        const selectedId = singleChoices[field.id]
        const optionLabel = field.options.find((option) => option.id === selectedId)?.label ?? selectedId
        return selectedId ? [{ label: field.label, value: optionLabel }] : []
      }
      if (field.type === 'dual_choice') {
        const choice = dualChoices[field.id]
        const firstLabel =
          field.options.find((option) => option.id === choice?.first)?.label ?? choice?.first ?? 'Não definido'
        const secondLabel =
          field.options.find((option) => option.id === choice?.second)?.label ?? choice?.second ?? 'Não definido'
        return [
          { label: field.firstLabel ?? 'Opção 1', value: firstLabel },
          { label: field.secondLabel ?? 'Opção 2', value: secondLabel },
        ]
      }
      if (field.type === 'half_toggle') {
        const state = halfToggles[field.id]
        if (!state?.enabled) return []
        const firstLabel =
          field.options.find((option) => option.id === state.first)?.label ?? state.first ?? 'Não definido'
        const secondLabel =
          field.options.find((option) => option.id === state.second)?.label ?? state.second ?? 'Não definido'
        return [
          { label: field.firstLabel ?? 'Metade 1', value: firstLabel },
          { label: field.secondLabel ?? 'Metade 2', value: secondLabel },
        ]
      }
      if (field.type === 'multi_choice') {
        const selected = multiChoices[field.id] ?? []
        if (!selected.length) return []
        const optionLabels = field.options
          .filter((option) => selected.includes(option.id))
          .map((option) => option.label)
          .join(', ')
        return [{ label: field.label, value: optionLabels }]
      }
      return []
    })

    const selection: CustomizationSelection = {
      fields,
      notes: customization.allowNotes && notes.trim() ? notes.trim() : undefined,
      priceAdjustment: priceAdjustment !== 0 ? priceAdjustment : undefined,
    }
    onConfirm({ selection, unitPrice })
  }

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center px-4 ${
        isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      } transition-opacity`}
      aria-hidden={!isOpen}
    >
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative z-10 w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-black/40">Personalização</p>
            <h3 className="font-display text-xl text-brand-secondary">{product.name}</h3>
            <p className="text-sm text-black/60">{product.description}</p>
          </div>
          <button onClick={onClose} className="rounded-full border border-black/10 p-2 text-sm">
            ✕
          </button>
        </div>

        <div className="mt-6 space-y-4">
          {customization.fields.map((field) => {
            if (field.type === 'single_choice') {
              return (
                <label key={field.id} className="flex flex-col gap-2 text-sm text-black/70">
                  {field.label}
                  <select
                    value={singleChoices[field.id] ?? ''}
                    onChange={(event) => setSingleChoices((prev) => ({ ...prev, [field.id]: event.target.value }))}
                    className="rounded-2xl border border-black/10 px-3 py-3"
                    required={field.required}
                  >
                    <option value="">Selecione</option>
                    {field.options.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  {field.options.some((option) => option.description) && (
                    <ul className="space-y-1 rounded-2xl bg-black/5 p-3 text-xs text-black/60">
                      {field.options.map(
                        (option) =>
                          option.description && (
                            <li key={`${field.id}-${option.id}`}>
                              <span className="font-semibold">{option.label}</span>: {option.description}
                            </li>
                          ),
                      )}
                    </ul>
                  )}
                </label>
              )
            }

            if (field.type === 'dual_choice') {
              const choice = dualChoices[field.id] ?? {}
              return (
                <div key={field.id} className="rounded-3xl border border-black/5 p-4">
                  <p className="text-sm font-semibold text-brand-secondary">{field.label}</p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <label className="flex flex-col gap-1 text-xs text-black/60">
                      {field.firstLabel ?? 'Primeira metade'}
                      <select
                        value={choice.first ?? ''}
                        onChange={(event) =>
                          setDualChoices((prev) => ({
                            ...prev,
                            [field.id]: { ...prev[field.id], first: event.target.value },
                          }))
                        }
                        className="rounded-2xl border border-black/10 px-3 py-2 text-sm"
                        required={field.required}
                      >
                        <option value="">Selecione</option>
                        {field.options.map((option) => (
                          <option key={`${field.id}-${option.id}-first`} value={option.id}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="flex flex-col gap-1 text-xs text-black/60">
                      {field.secondLabel ?? 'Segunda metade'}
                      <select
                        value={choice.second ?? ''}
                        onChange={(event) =>
                          setDualChoices((prev) => ({
                            ...prev,
                            [field.id]: { ...prev[field.id], second: event.target.value },
                          }))
                        }
                        className="rounded-2xl border border-black/10 px-3 py-2 text-sm"
                        required={field.required}
                      >
                        <option value="">Selecione</option>
                        {field.options.map((option) => (
                          <option key={`${field.id}-${option.id}-second`} value={option.id}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                </div>
              )
            }

            if (field.type === 'half_toggle') {
              const state = halfToggles[field.id] ?? { enabled: false }
              const toggleActive = state.enabled
              return (
                <div key={field.id} className="rounded-3xl border border-black/5 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-brand-secondary">{field.label}</p>
                      <p className="text-xs text-black/50">{field.toggleLabel}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setHalfToggles((prev) => ({
                          ...prev,
                          [field.id]: toggleActive ? { enabled: false } : { enabled: true },
                        }))
                      }
                      className={`rounded-full px-4 py-1 text-xs font-semibold ${
                        toggleActive ? 'bg-brand-primary text-white' : 'border border-black/10 text-black/60'
                      }`}
                    >
                      {toggleActive ? 'Meio a meio ativado' : 'Ativar meio a meio'}
                    </button>
                  </div>
                  {toggleActive && (
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <label className="flex flex-col gap-1 text-xs text-black/60">
                        {field.firstLabel ?? 'Metade 1'}
                        <select
                          value={state.first ?? ''}
                          onChange={(event) =>
                            setHalfToggles((prev) => ({
                              ...prev,
                              [field.id]: { ...prev[field.id], enabled: true, first: event.target.value },
                            }))
                          }
                          className="rounded-2xl border border-black/10 px-3 py-2 text-sm"
                          required
                        >
                          <option value="">Selecione</option>
                          {field.options.map((option) => (
                            <option key={`${field.id}-${option.id}-first`} value={option.id}>
                              {option.label} ({formatCurrency(option.price)})
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="flex flex-col gap-1 text-xs text-black/60">
                        {field.secondLabel ?? 'Metade 2'}
                        <select
                          value={state.second ?? ''}
                          onChange={(event) =>
                            setHalfToggles((prev) => ({
                              ...prev,
                              [field.id]: { ...prev[field.id], enabled: true, second: event.target.value },
                            }))
                          }
                          className="rounded-2xl border border-black/10 px-3 py-2 text-sm"
                          required
                        >
                          <option value="">Selecione</option>
                          {field.options.map((option) => (
                            <option key={`${field.id}-${option.id}-second`} value={option.id}>
                              {option.label} ({formatCurrency(option.price)})
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>
                  )}
                </div>
              )
            }

            if (field.type === 'multi_choice') {
              const selected = multiChoices[field.id] ?? []
              const maxReached = field.max ? selected.length >= field.max : false
              return (
                <div key={field.id} className="rounded-3xl border border-black/5 p-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-brand-secondary">{field.label}</span>
                    <span className="text-xs text-black/50">
                      {selected.length}
                      {field.max ? `/${field.max}` : ''} selecionados
                    </span>
                  </div>
                  {field.hint && <p className="mt-1 text-xs text-black/50">{field.hint}</p>}
                  <div className="mt-3 flex flex-col gap-2">
                    {field.options.map((option) => {
                      const checked = selected.includes(option.id)
                      const disabled = !checked && maxReached
                      return (
                        <label
                          key={`${field.id}-${option.id}`}
                          className={`flex items-center gap-3 rounded-2xl border px-3 py-2 text-sm ${
                            checked ? 'border-brand-primary bg-brand-primary/5' : 'border-black/10'
                          } ${disabled ? 'opacity-60' : ''}`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            disabled={disabled}
                            onChange={() => toggleMultiOption(field.id, option.id, field.max)}
                            className="h-4 w-4"
                          />
                          <div>
                            <p className="font-semibold text-brand-secondary">{option.label}</p>
                            {option.description && <p className="text-xs text-black/50">{option.description}</p>}
                          </div>
                        </label>
                      )
                    })}
                  </div>
                </div>
              )
            }

            return null
          })}

          {customization.allowNotes && (
            <label className="flex flex-col gap-1 text-sm text-black/70">
              {customization.notesLabel ?? 'Observações'}
              <textarea
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                className="min-h-24 rounded-2xl border border-black/10 px-3 py-2"
                placeholder={customization.notesPlaceholder}
              />
            </label>
          )}

          <div className="flex items-center justify-between rounded-2xl bg-black/5 px-4 py-3 text-sm text-black/60">
            <span>Valor do item</span>
            <span className="font-display text-lg text-brand-secondary">{formatCurrency(unitPrice)}</span>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button onClick={onClose} className="rounded-2xl border border-black/10 px-4 py-2 text-sm font-semibold">
            Cancelar
          </button>
          <button
            onClick={handleConfirm}
            disabled={!isValid}
            className="rounded-2xl bg-brand-primary px-4 py-2 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Adicionar ao carrinho
          </button>
        </div>
      </div>
    </div>
  )
}
