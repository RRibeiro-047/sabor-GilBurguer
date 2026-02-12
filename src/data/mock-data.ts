export interface Product {
  id: number;
  nome: string;
  descricao: string;
  preco: number;
  categoria: string;
  imagem: string;
  maisPedido?: boolean;
  ingredientes: string[];
  extras: Extra[];
}

export interface Extra {
  nome: string;
  preco: number;
}

export interface CartItem {
  id: number;
  productId: number;
  nome: string;
  precoBase: number;
  quantidade: number;
  extras: Extra[];
  removidos: string[];
  observacao: string;
  precoTotal: number;
  imagem: string;
}

export interface Combo {
  id: number;
  nome: string;
  descricao: string;
  precoOriginal: number;
  precoPromo: number;
  imagem: string;
}

export interface Depoimento {
  id: number;
  nome: string;
  avatar: string;
  estrelas: number;
  comentario: string;
}

export const categorias = [
  { id: "lanches-tradicionais", nome: "🍔 Lanches Tradicionais" },
  { id: "porcoes", nome: "🍟 Porções" },
  { id: "gourmet", nome: "⭐ Gourmet" },
  { id: "bebidas", nome: "🥤 Bebidas" },
];

export const extras: Extra[] = [
  { nome: "Hambúrguer", preco: 4.00 },
  { nome: "Queijo", preco: 4.00 },
  { nome: "Calabresa", preco: 7.00 },
  { nome: "Alcatra", preco: 8.00 },
  { nome: "Bacon", preco: 8.00 },
  { nome: "Frango", preco: 6.00 },
  { nome: "Cebola", preco: 3.00 },
  { nome: "Presunto", preco: 4.00 },
  { nome: "Alface", preco: 1.00 },
  { nome: "Tomate", preco: 2.00 },
];

export const produtos: Product[] = [
  // LANCHES TRADICIONAIS
  {
    id: 1,
    nome: "X-Burguer",
    descricao: "Pão, hambúrguer 120g, presunto, queijo",
    preco: 10.00,
    categoria: "lanches-tradicionais",
    imagem: "🍔",
    ingredientes: ["Presunto", "Queijo"],
    extras: extras,
  },
  {
    id: 2,
    nome: "X-Salada",
    descricao: "Pão, alface, tomate, hambúrguer, presunto, queijo, milho, ervilha, pepino, batata palha",
    preco: 19.00,
    categoria: "lanches-tradicionais",
    imagem: "🥗",
    maisPedido: true,
    ingredientes: ["Alface", "Tomate", "Presunto", "Queijo", "Milho", "Ervilha", "Pepino", "Batata palha"],
    extras: extras,
  },
  {
    id: 3,
    nome: "X-Egg",
    descricao: "Pão, hambúrguer 120g, queijo, presunto, alface, tomate, milho, ervilha, pepino, batata palha",
    preco: 21.00,
    categoria: "lanches-tradicionais",
    imagem: "🥚",
    ingredientes: ["Queijo", "Presunto", "Alface", "Tomate", "Milho", "Ervilha", "Pepino", "Batata palha"],
    extras: extras,
  },
  {
    id: 4,
    nome: "X-Gi",
    descricao: "Pão, hambúrgueres 120g, ovo, queijo, presunto, alface, tomate",
    preco: 13.00,
    categoria: "lanches-tradicionais",
    imagem: "🍔",
    ingredientes: ["Ovo", "Queijo", "Presunto", "Alface", "Tomate"],
    extras: extras,
  },
  {
    id: 5,
    nome: "X-Galinha",
    descricao: "Pão, frango, queijo, presunto, alface, tomate, milho, batata palha",
    preco: 24.00,
    categoria: "lanches-tradicionais",
    imagem: "🐔",
    ingredientes: ["Frango", "Queijo", "Presunto", "Alface", "Tomate", "Milho", "Batata palha"],
    extras: extras,
  },
  {
    id: 6,
    nome: "X-Bacon",
    descricao: "Pão, hambúrguer 120g, bacon, queijo, presunto, alface, tomate, milho, ervilha, pepino, batata palha",
    preco: 25.00,
    categoria: "lanches-tradicionais",
    imagem: "🥓",
    maisPedido: true,
    ingredientes: ["Bacon", "Queijo", "Presunto", "Alface", "Tomate", "Milho", "Ervilha", "Pepino", "Batata palha"],
    extras: extras,
  },
  {
    id: 7,
    nome: "X-Calabresa",
    descricao: "Pão, calabresa, queijo, presunto, alface, tomate, milho, ervilha, batata palha",
    preco: 24.90,
    categoria: "lanches-tradicionais",
    imagem: "🌭",
    ingredientes: ["Calabresa", "Queijo", "Presunto", "Alface", "Tomate", "Milho", "Ervilha", "Batata palha"],
    extras: extras,
  },
  {
    id: 8,
    nome: "X-Alcatra",
    descricao: "Pão, alcatra, queijo, presunto, alface, tomate, milho, ervilha, pepino, batata palha",
    preco: 28.00,
    categoria: "lanches-tradicionais",
    imagem: "🥩",
    ingredientes: ["Alcatra", "Queijo", "Presunto", "Alface", "Tomate", "Milho", "Ervilha", "Pepino", "Batata palha"],
    extras: extras,
  },
  {
    id: 9,
    nome: "X-Dog",
    descricao: "Pão, salsicha, queijo, presunto, alface, tomate, milho, ervilha, pepino, batata palha",
    preco: 16.00,
    categoria: "lanches-tradicionais",
    imagem: "🌭",
    ingredientes: ["Salsicha", "Queijo", "Presunto", "Alface", "Tomate", "Milho", "Ervilha", "Pepino", "Batata palha"],
    extras: extras,
  },
  {
    id: 10,
    nome: "Big Gil",
    descricao: "Pão, 2 hambúrgueres 120g, ovo, bacon, queijo, presunto, alface, tomate",
    preco: 24.00,
    categoria: "lanches-tradicionais",
    imagem: "🍔",
    maisPedido: true,
    ingredientes: ["Ovo", "Bacon", "Queijo", "Presunto", "Alface", "Tomate"],
    extras: extras,
  },
  {
    id: 11,
    nome: "Big Bacon",
    descricao: "Pão, 1 hambúrguer 120g, bacon, queijo, presunto, ovo, cebola, molho da casa",
    preco: 23.00,
    categoria: "lanches-tradicionais",
    imagem: "🥓",
    ingredientes: ["Bacon", "Queijo", "Presunto", "Ovo", "Cebola", "Molho da casa"],
    extras: extras,
  },

  // PORÇÕES
  {
    id: 12,
    nome: "Fritas Kids",
    descricao: "Porção de fritas 300g",
    preco: 20.00,
    categoria: "porcoes",
    imagem: "🍟",
    ingredientes: [],
    extras: [],
  },
  {
    id: 13,
    nome: "Fritas Bacon e Cheddar",
    descricao: "Porção de fritas com bacon e cheddar",
    preco: 50.00,
    categoria: "porcoes",
    imagem: "🍟",
    maisPedido: true,
    ingredientes: [],
    extras: [],
  },
  {
    id: 14,
    nome: "Mista Turbinada",
    descricao: "Frango, bife, calabresa, coração, bacon, cebola e batata frita",
    preco: 85.00,
    categoria: "porcoes",
    imagem: "🥘",
    ingredientes: [],
    extras: [],
  },
  {
    id: 15,
    nome: "Mista",
    descricao: "Frango, bife, calabresa, coração e anéis de cebola",
    preco: 75.00,
    categoria: "porcoes",
    imagem: "🥘",
    ingredientes: [],
    extras: [],
  },
  {
    id: 16,
    nome: "Aipim com Bacon",
    descricao: "Porção de aipim com bacon crocante",
    preco: 35.00,
    categoria: "porcoes",
    imagem: "🥔",
    ingredientes: [],
    extras: [],
  },

  // GOURMET
  {
    id: 17,
    nome: "Gi-Alcatra",
    descricao: "Pão, alcatra, cebola refogada, alface, pepino, molho americano, queijo, catupiry, batata fritas 200g",
    preco: 38.00,
    categoria: "gourmet",
    imagem: "⭐",
    maisPedido: true,
    ingredientes: ["Alcatra", "Cebola refogada", "Alface", "Pepino", "Molho americano", "Queijo", "Catupiry"],
    extras: extras,
  },
  {
    id: 18,
    nome: "Gi-Bacon",
    descricao: "Pão, hambúrguer 180g, bacon, alface, pepino, queijo, molho pesto, batata fritas 200g",
    preco: 37.00,
    categoria: "gourmet",
    imagem: "⭐",
    ingredientes: ["Bacon", "Alface", "Pepino", "Queijo", "Molho pesto"],
    extras: extras,
  },
  {
    id: 19,
    nome: "Gi-Frango Crocante",
    descricao: "Pão, frango crocante, alface, pepino, anéis de cebola, molho americano, queijo mussarela, batata fritas 200g",
    preco: 36.90,
    categoria: "gourmet",
    imagem: "⭐",
    ingredientes: ["Frango crocante", "Alface", "Pepino", "Anéis de cebola", "Molho americano", "Queijo mussarela"],
    extras: extras,
  },

  // BEBIDAS
  {
    id: 20,
    nome: "Refrigerante 600ml",
    descricao: "Refrigerante 600ml",
    preco: 8.50,
    categoria: "bebidas",
    imagem: "🥤",
    ingredientes: [],
    extras: [],
  },
  {
    id: 21,
    nome: "Refrigerante Lata",
    descricao: "Refrigerante lata 350ml",
    preco: 6.00,
    categoria: "bebidas",
    imagem: "🥫",
    ingredientes: [],
    extras: [],
  },
  {
    id: 22,
    nome: "Refrigerante 2L",
    descricao: "Refrigerante 2 litros",
    preco: 15.90,
    categoria: "bebidas",
    imagem: "🍾",
    ingredientes: [],
    extras: [],
  },
];

export const combos: Combo[] = [
  {
    id: 1,
    nome: "Combinado do Dia",
    descricao: "1 Lanche c/ pão, hambúrguer tradicional, bacon, queijo e alface + 1 Fritas 190g + 1 Coca Mini",
    precoOriginal: 35.00,
    precoPromo: 26.90,
    imagem: "🍔🍟🥤",
  },
];

export const depoimentos: Depoimento[] = [
  {
    id: 1,
    nome: "Maria Silva",
    avatar: "MS",
    estrelas: 5,
    comentario: "Melhor hambúrguer da região! O Big Gil é espetacular, super recheado. Entrega rápida pelo delivery!",
  },
  {
    id: 2,
    nome: "João Santos",
    avatar: "JS",
    estrelas: 5,
    comentario: "O X-Bacon é incrível! Virou meu pedido fixo toda sexta. Atendimento nota 10!",
  },
  {
    id: 3,
    nome: "Ana Oliveira",
    avatar: "AO",
    estrelas: 4,
    comentario: "A Mista Turbinada é gigante! Dá pra dividir com a família inteira. Super recomendo o Gil Burguer!",
  },
];

export const mockUser = {
  id: 123,
  nome: "Cliente Teste",
  email: "cliente@email.com",
  celular: "(47) 99128-4019",
  logado: false,
  enderecos: [
    {
      id: 1,
      cep: "12345-678",
      logradouro: "Rua das Flores",
      numero: "123",
      complemento: "Apto 42",
      bairro: "Centro",
      cidade: "São Paulo",
      uf: "SP",
      principal: true,
    },
  ],
  favoritos: [6, 10],
};
