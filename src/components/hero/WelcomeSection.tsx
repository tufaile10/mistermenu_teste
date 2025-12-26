export function WelcomeSection() {
  return (
    <section className="space-y-4 rounded-3xl bg-gradient-to-br from-white via-white to-surface-muted p-6 text-center shadow-soft sm:text-left">
      <p className="text-xs uppercase tracking-[0.3em] text-black/40">Restaurante Teste</p>
      <h1 className="font-display text-3xl leading-tight text-brand-secondary">
        Bem-vindo ao Restaurante Teste
      </h1>
      <p className="text-base text-black/60">
        Peça seus pratos favoritos de forma rápida e prática. Monte seu pedido por aqui e, ao final, enviamos uma
        mensagem direta no WhatsApp para finalizar com nossa equipe.
      </p>
    </section>
  )
}
