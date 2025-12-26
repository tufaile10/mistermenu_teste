## Restaurante Teste – Layout Base

### Tecnologias
- React 19 + Vite + TypeScript
- Tailwind CSS configurado com fontes Space Grotesk / Work Sans
- React Router para rotas `/` e `/dashboard`

### Estrutura Principal
```
src/
  components/
    cart/ (CartBar, CartDrawer, CartDesktopPanel, OrderSummary)
    dashboard/ (Sidebar)
    hero/ (WelcomeSection)
    layout/ (Header, Footer)
    menu/ (CategoryTabs, ProductCard, CustomizationModal)
  config/restaurantConfig.ts
  data/mockOrders.ts
  hooks/useCart.ts
  pages/PublicMenu.tsx
  pages/RestaurantDashboard.tsx
  types.ts
  utils/currency.ts
```

### Fluxo Público (`/`)
- Header fixo com logo e destaques.
- Seção de boas-vindas e cardápio com tabs para Lanches, Pizzas, Comida Japonesa e Marmitas.
- `ProductCard` mostra selo e botão:
  - “Adicionar” (sem customização)
  - “Personalizar” (abre `CustomizationModal`).
- `CustomizationModal` suporta:
  - `single_choice`
  - `dual_choice`
  - `half_toggle` (meio a meio de pizza, calcula 50% + 50% e exige duas metades ao ativar)
  - `multi_choice` (com min/max para complementos de marmita)
  - Observações opcionais
  - Exibe valor final do item.
- Carrinho (hook `useCart`) guarda `unitPrice`, `customization` com ajuste de preço, e gera mensagem para WhatsApp.
  - Mobile: barra fixa + drawer.
  - Desktop: painel lateral fixo.

### Dashboard (`/dashboard`)
- Sidebar responsiva (botão no mobile).
- Seções:
  - **Pedidos**: lista mock (`mockOrders`) + detalhe com mudança de status.
  - **Cardápio**: categorias com itens, toggle de disponibilidade e botão “Adicionar item” (mock in-memory).
  - **Configurações**: inputs para nome, logo, cor, WhatsApp, toggle “Permitir pedidos”. Cor primária atualiza CSS custom property.
  - Comentários indicando integração futura com Supabase/n8n.

### Configuração Central
`restaurantConfig.ts` define:
- Nome, logo, cores, destaque.
- Categorias com produtos e customizações default.
- Contato (WhatsApp, endereço).

### Execução
1. `npm install`
2. `npm run dev` (http://localhost:5173)
3. `npm run build`

### Próximos Passos Sugeridos
1. Tests/Storybook para modal de customização e carrinho.
2. Layouts específicos para cada nicho (ex.: página “Cardápio do Dia”).
3. Autenticação simulada para dashboard e integração real com WhatsApp/n8n/Supabase.
