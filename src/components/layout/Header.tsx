interface HeaderProps {
  name: string
  logoUrl: string
  highlights?: string[]
}

export function Header({ name, logoUrl, highlights = [] }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-brand-primary text-white shadow-soft">
      <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-3 sm:px-6">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 font-display text-lg font-semibold">
          <img
            src={logoUrl}
            alt={name}
            className="h-10 w-10 rounded-full border border-white/20 object-cover"
          />
        </div>
        <div className="flex flex-1 flex-col">
          <span className="font-display text-lg font-semibold text-white">{name}</span>
          <p className="text-xs text-white/80">Cardápio online para pedidos imediatos</p>
        </div>
        {highlights.length > 0 && (
          <div className="hidden gap-2 sm:flex">
            {highlights.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs text-white"
              >
                {item}
              </span>
            ))}
          </div>
        )}
      </div>
    </header>
  )
}
