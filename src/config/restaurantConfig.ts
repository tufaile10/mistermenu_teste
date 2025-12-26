import type { RestaurantConfig } from '../types'
import logo from '../assets/logo.png'

const pizzaHalfOptions = [
  { id: 'pizza-1', label: 'Margherita Premium', price: 62 },
  { id: 'pizza-2', label: 'Calabresa Artesanal', price: 58 },
  { id: 'pizza-3', label: 'Trufada de Cogumelos', price: 72 },
  { id: 'pizza-4', label: 'Pepperoni Artesanal', price: 64 },
  { id: 'pizza-5', label: 'Quatro Queijos', price: 60 },
]

const marmitaComplementOptions = [
  { id: 'compl-1', label: 'Farofa artesanal' },
  { id: 'compl-2', label: 'Vinagrete fresco' },
  { id: 'compl-3', label: 'Legumes tostados' },
  { id: 'compl-4', label: 'Purê de raízes' },
  { id: 'compl-5', label: 'Molho extra' },
]

export const restaurantConfig: RestaurantConfig = {
  restaurantName: 'Restaurante Teste',
  logoUrl: logo,
  primaryColor: '#FF5722',
  secondaryColor: '#212121',
  categories: [
    {
      id: 'lanches',
      name: 'Lanches',
      description: 'Sanduíches cheios de sabor para qualquer momento',
      items: [
        {
          id: 'lanche-1',
          name: 'Burger Clássico',
          description: 'Pão brioche, blend especial, queijo e molho autoral',
          price: 32,
          badge: 'Popular',
        },
        {
          id: 'lanche-2',
          name: 'Sanduíche Crocante',
          description: 'Frango empanado, maionese de ervas e picles',
          price: 28,
        },
        {
          id: 'lanche-3',
          name: 'Veggie Grill',
          description: 'Hambúrguer vegetal, rúcula e pesto de castanhas',
          price: 30,
          badge: 'Novo',
        },
      ],
    },
    {
      id: 'pizzas',
      name: 'Pizzas',
      description: 'Massa de fermentação longa com ingredientes selecionados',
      items: [
        {
          id: 'pizza-1',
          name: 'Margherita Premium',
          description: 'Molho artesanal, mozzarella de búfala e manjericão',
          price: 62,
          customization: {
            fields: [
              {
                type: 'half_toggle',
                id: 'pizza-halves',
                label: 'Personalize sua pizza',
                toggleLabel: 'Ativar meio a meio (+50% do valor)',
                firstLabel: 'Metade 1',
                secondLabel: 'Metade 2',
                options: pizzaHalfOptions,
              },
            ],
            allowNotes: true,
            notesLabel: 'Observações da pizza',
            notesPlaceholder: 'Ex.: borda recheada, menos molho, etc.',
          },
        },
        {
          id: 'pizza-2',
          name: 'Calabresa Artesanal',
          description: 'Calabresa defumada, cebola roxa e chimichurri',
          price: 58,
          badge: 'Popular',
          customization: {
            fields: [
              {
                type: 'half_toggle',
                id: 'pizza-halves',
                label: 'Personalize sua pizza',
                toggleLabel: 'Ativar meio a meio (+50% do valor)',
                firstLabel: 'Metade 1',
                secondLabel: 'Metade 2',
                options: pizzaHalfOptions,
              },
            ],
            allowNotes: true,
            notesLabel: 'Observações da pizza',
            notesPlaceholder: 'Ex.: extra queijo, retirar cebola...',
          },
        },
        {
          id: 'pizza-3',
          name: 'Trufada de Cogumelos',
          description: 'Mix de cogumelos, azeite trufado e parmesão',
          price: 72,
          badge: 'Especial',
          customization: {
            fields: [
              {
                type: 'half_toggle',
                id: 'pizza-halves',
                label: 'Personalize sua pizza',
                toggleLabel: 'Ativar meio a meio (+50% do valor)',
                firstLabel: 'Metade 1',
                secondLabel: 'Segunda metade',
                options: pizzaHalfOptions,
              },
            ],
            allowNotes: true,
            notesLabel: 'Observações da pizza',
            notesPlaceholder: 'Ex.: massa fina, cortar em 8 pedaços...',
          },
        },
      ],
    },
    {
      id: 'japones',
      name: 'Comida Japonesa',
      description: 'Clássicos orientais com toque autoral',
      items: [
        {
          id: 'japa-1',
          name: 'Combo Fresh',
          description: '20 peças variadas com foco em sabores frescos',
          price: 84,
        },
        {
          id: 'japa-2',
          name: 'Temaki Spicy Tuna',
          description: 'Atum, crispy e molho picante equilibrado',
          price: 34,
          badge: 'Promoção',
        },
        {
          id: 'japa-3',
          name: 'Uramaki Crispy',
          description: 'Salmão, cream cheese e cobertura crocante',
          price: 46,
        },
      ],
    },
    {
      id: 'marmitas',
      name: 'Marmitas',
      description: 'Opções equilibradas para o dia a dia',
      items: [
        {
          id: 'marmita-1',
          name: 'Executiva da Casa',
          description: 'Arroz, feijão, grelhado, salada e acompanhamento',
          price: 28,
          customization: {
            fields: [
              {
                type: 'single_choice',
                id: 'menu-dia',
                label: 'Escolha o cardápio do dia',
                required: true,
                options: [
                  { id: 'tradicional', label: 'Tradicional • Feijão preto + carne assada' },
                  { id: 'caseira', label: 'Caseira • Frango grelhado + legumes' },
                  { id: 'fit', label: 'Fit • Peixe grelhado + arroz integral' },
                ],
              },
              {
                type: 'multi_choice',
                id: 'marmita-complementos',
                label: 'Complementos incluídos',
                min: 1,
                max: 2,
                hint: 'Escolha até 2 complementos',
                options: marmitaComplementOptions,
              },
            ],
            allowNotes: true,
            notesLabel: 'Observações da marmita',
            notesPlaceholder: 'Ex.: sem salada, trocar feijão por legumes...',
          },
        },
        {
          id: 'marmita-2',
          name: 'Low Carb Mediterrânea',
          description: 'Frango grelhado, mix de folhas, legumes assados',
          price: 34,
          customization: {
            fields: [
              {
                type: 'single_choice',
                id: 'menu-dia',
                label: 'Escolha o cardápio do dia',
                required: true,
                options: [
                  { id: 'greek', label: 'Clássica Mediterrânea' },
                  { id: 'protein', label: 'Proteica com frango e legumes' },
                  { id: 'veggie', label: 'Veggie com grãos e castanhas' },
                ],
              },
              {
                type: 'multi_choice',
                id: 'marmita-complementos',
                label: 'Complementos incluídos',
                min: 1,
                max: 2,
                hint: 'Escolha até 2 complementos',
                options: marmitaComplementOptions,
              },
            ],
            allowNotes: true,
            notesLabel: 'Observações da marmita',
            notesPlaceholder: 'Ex.: incluir molho à parte, retirar cebola...',
          },
        },
        {
          id: 'marmita-3',
          name: 'Veggie Comfort',
          description: 'Grãos, legumes tostados e molho cítrico',
          price: 30,
          customization: {
            fields: [
              {
                type: 'single_choice',
                id: 'menu-dia',
                label: 'Escolha o cardápio do dia',
                required: true,
                options: [
                  { id: 'asiatica', label: 'Asiática com tofu caramelizado' },
                  { id: 'latina', label: 'Latina com mix de feijões' },
                  { id: 'comfort', label: 'Comfort com purê de raízes' },
                ],
              },
              {
                type: 'multi_choice',
                id: 'marmita-complementos',
                label: 'Complementos incluídos',
                min: 1,
                max: 2,
                hint: 'Escolha até 2 complementos',
                options: marmitaComplementOptions,
              },
            ],
            allowNotes: true,
            notesLabel: 'Observações da marmita',
            notesPlaceholder: 'Ex.: sem coentro, servir com molho agridoce...',
          },
        },
      ],
    },
  ],
  contact: {
    whatsapp: '+55 11 90000-0000',
    address: 'Rua das Figueiras, 123 • Centro',
  },
  highlights: ['Entrega rápida', 'Ingredientes selecionados', 'Pedido pelo site + WhatsApp'],
}
