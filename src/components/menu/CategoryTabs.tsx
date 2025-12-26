interface CategoryTabsProps {
  categories: { id: string; name: string }[]
  activeCategory: string
  onSelect: (categoryId: string) => void
}

export function CategoryTabs({ categories, activeCategory, onSelect }: CategoryTabsProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {categories.map((category) => {
        const isActive = category.id === activeCategory
        return (
          <button
            key={category.id}
            onClick={() => onSelect(category.id)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              isActive
                ? 'bg-brand-primary text-white shadow-soft'
                : 'bg-white text-brand-secondary border border-black/5'
            }`}
          >
            {category.name}
          </button>
        )
      })}
    </div>
  )
}
