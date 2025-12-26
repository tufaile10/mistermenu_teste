export function Footer() {
  return (
    <footer className="border-t border-black/5 bg-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-6 text-center text-sm text-black/60 sm:flex-row sm:items-center sm:justify-between sm:text-left">
        <div>
          <p className="font-semibold text-brand-secondary">Restaurante Teste</p>
          <p>Layout demonstrativo – Restaurante Teste</p>
        </div>
        <div className="flex justify-center gap-4 text-xs text-black/50 sm:justify-end">
          <a href="#" className="hover:text-brand-primary transition-colors">
            Política de Privacidade
          </a>
          <a href="#" className="hover:text-brand-primary transition-colors">
            Termos de Uso
          </a>
          <a href="#" className="hover:text-brand-primary transition-colors">
            Contato
          </a>
        </div>
      </div>
    </footer>
  )
}
