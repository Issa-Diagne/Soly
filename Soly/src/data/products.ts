
import { Product } from '../types/product';

export const products: Product[] = [
  // Jus de fruits (1L en bouteille en verre)
  {
    id: "jus-bissap-rouge",
    name: "Jus de Bissap Rouge",
    description: "Jus de fleurs d'hibiscus riche en saveurs et en antioxydants. Servi frais pour une expérience rafraîchissante.",
    price: 2000,
    imageUrl: "/images/8b239555-80c0-4dc6-9e84-cf2852868a48.png",
    category: "Jus de Fruits",
    stock: 30,
    volume: "1L - Bouteille verre",
    featured: true
  },
  {
    id: "jus-bouye",
    name: "Jus de Bouye (Pain de singe)",
    description: "Jus du fruit du baobab, riche en vitamines et au goût unique. Une spécialité africaine reconnue pour ses bienfaits.",
    price: 2000,
    imageUrl: "/images/5f698471-ebe4-4a8c-bbba-e0efdb0f862c.png",
    category: "Jus de Fruits",
    stock: 25,
    volume: "1L - Bouteille verre",
    featured: false
  },
  {
    id: "jus-bouye-plastique",
    name: "Jus de Bouye (Pain de singe) - Plastique",
    description: "Jus du fruit du baobab en bouteille plastique, riche en vitamines et au goût unique.",
    price: 1500,
    imageUrl: "/images/5f698471-ebe4-4a8c-bbba-e0efdb0f862c.png",
    category: "Jus de Fruits",
    stock: 25,
    volume: "1L - Bouteille plastique",
    featured: false
  },
  {
    id: "jus-bouye-diabetique",
    name: "Jus de Bouye (Pain de singe) - Diabétique",
    description: "Version spéciale pour diabétiques du jus de bouye, avec une formulation adaptée aux besoins des personnes diabétiques.",
    price: 2200,
    imageUrl: "/images/35dfa7dc-606c-4807-bc3e-f126b30f4c2e.png",
    category: "Jus de Fruits",
    stock: 20,
    volume: "1L - Bouteille verre (Spécial Diabétique)",
    featured: false
  },
  {
    id: "jus-gingembre",
    name: "Jus de Gingembre",
    description: "Jus de gingembre frais, dynamisant et légèrement épicé. Un concentré d'énergie et de bien-être.",
    price: 1500,
    imageUrl: "/images/f13e7908-7044-4cc7-b984-db29a81e366a.png",
    category: "Jus de Fruits",
    stock: 40,
    volume: "1L - Bouteille plastique",
    featured: true
  },
  {
    id: "jus-tamarin",
    name: "Jus de Tamarin",
    description: "Jus au goût unique et légèrement acidulé du tamarin. Une saveur exotique pour rafraîchir vos journées.",
    price: 2000,
    imageUrl: "/images/17dbbb1d-d8bd-499e-84b9-97e1a214fefc.png",
    category: "Jus de Fruits",
    stock: 25,
    volume: "1L - Bouteille verre",
    featured: false
  },
  {
    id: "nectar-bissap-rouge",
    name: "Nectar de Bissap Rouge",
    description: "Version plus douce et onctueuse du jus de bissap, idéale pour accompagner vos desserts.",
    price: 2000,
    imageUrl: "/images/7d97fbcf-53fc-4971-94fd-bb399d402d2b.png",
    category: "Jus de Fruits",
    stock: 20,
    volume: "1L",
    featured: true
  },
  
  // Cocktails (1L)
  {
    id: "cocktail-bissap-ananas",
    name: "Cocktail Bissap Blanc Ananas",
    description: "Mélange rafraîchissant de bissap blanc et d'ananas, pour une explosion de saveurs tropicales.",
    price: 1500,
    imageUrl: "/images/7d97fbcf-53fc-4971-94fd-bb399d402d2b.png",
    category: "Cocktails",
    stock: 20,
    volume: "1L",
    featured: true
  },
  {
    id: "cocktail-bissap-gingembre",
    name: "Cocktail Bissap Rouge Gingembre",
    description: "Association dynamique du bissap rouge et du gingembre, alliant douceur fruitée et notes épicées.",
    price: 1500,
    imageUrl: "/images/8b239555-80c0-4dc6-9e84-cf2852868a48.png",
    category: "Cocktails",
    stock: 15,
    volume: "1L",
    featured: true
  },
  {
    id: "cocktail-bouye-bissap",
    name: "Cocktail Bouye Bissap Rouge",
    description: "Mélange exotique du jus de bouye et de bissap rouge, une combinaison riche en saveurs et en bienfaits.",
    price: 1500,
    imageUrl: "/images/8b239555-80c0-4dc6-9e84-cf2852868a48.png",
    category: "Cocktails",
    stock: 18,
    volume: "1L",
    featured: false
  },
  {
    id: "cocktail-bouye-corossol",
    name: "Cocktail Bouye Corossol",
    description: "Mélange délicieux de jus de bouye et de corossol, pour une expérience gustative unique et exotique.",
    price: 1500,
    imageUrl: "/images/35dfa7dc-606c-4807-bc3e-f126b30f4c2e.png",
    category: "Cocktails",
    stock: 12,
    volume: "1L",
    featured: false
  },
  {
    id: "cocktail-gingembre-ananas",
    name: "Cocktail Gingembre Ananas",
    description: "Fusion énergisante de gingembre et d'ananas, un mélange parfait entre fraîcheur et vitalité.",
    price: 1500,
    imageUrl: "/images/f13e7908-7044-4cc7-b984-db29a81e366a.png",
    category: "Cocktails",
    stock: 20,
    volume: "1L",
    featured: true
  },
  
  // Sirops (1L)
  {
    id: "sirop-tamarin",
    name: "Sirop de Tamarin",
    description: "Sirop concentré de tamarin, parfait pour créer vos propres cocktails ou agrémenter vos desserts.",
    price: 3500,
    imageUrl: "/images/17dbbb1d-d8bd-499e-84b9-97e1a214fefc.png",
    category: "Sirops",
    stock: 25,
    volume: "1L",
    featured: false
  },
  {
    id: "sirop-citron",
    name: "Sirop de Citron",
    description: "Sirop au goût acidulé et rafraîchissant de citron. Idéal pour les limonades maison ou comme ingrédient dans vos pâtisseries.",
    price: 3500,
    imageUrl: "/images/b1512975-7898-4bc6-a233-5676d676b6ac.png",
    category: "Sirops",
    stock: 30,
    volume: "1L",
    featured: true
  },
  {
    id: "sirop-bissap-rouge",
    name: "Sirop de Bissap Rouge",
    description: "Sirop concentré à base de fleurs d'hibiscus, idéal pour créer des boissons rafraîchissantes ou parfumer vos desserts.",
    price: 2000,
    imageUrl: "/images/7d97fbcf-53fc-4971-94fd-bb399d402d2b.png",
    category: "Sirops",
    stock: 20,
    volume: "1L",
    featured: true
  },
  
  // Croquettes
  {
    id: "croquettes-50g",
    name: "Croquettes au four",
    description: "Délicieuses croquettes cuites au four, savoureuses et croustillantes. Parfaites pour un en-cas sain.",
    price: 500,
    imageUrl: "/images/8b239555-80c0-4dc6-9e84-cf2852868a48.png",
    category: "Croquettes",
    stock: 50,
    volume: "Sachet de 50g",
    featured: true
  },
  {
    id: "croquettes-100g",
    name: "Croquettes au four",
    description: "Délicieuses croquettes cuites au four, savoureuses et croustillantes. Idéales pour partager.",
    price: 1000,
    imageUrl: "/images/8b239555-80c0-4dc6-9e84-cf2852868a48.png",
    category: "Croquettes",
    stock: 40,
    volume: "Sachet de 100g",
    featured: true
  },

  // Paniers combinés
  {
    id: "panier-20000",
    name: "Panier Découverte",
    description: "Assortiment comprenant 5 jus de 1L et 6 sachets de croquettes de 100g. Idéal pour découvrir nos produits.",
    price: 20000,
    imageUrl: "/images/35dfa7dc-606c-4807-bc3e-f126b30f4c2e.png",
    category: "Paniers combinés",
    stock: 10,
    volume: "5 jus + 6 croquettes",
    featured: true
  },
  {
    id: "panier-25000",
    name: "Panier Premium",
    description: "Assortiment premium comprenant 3 jus de 1L, 5 sachets de croquettes de 100g et 1L de miel naturel.",
    price: 25000,
    imageUrl: "/images/35dfa7dc-606c-4807-bc3e-f126b30f4c2e.png",
    category: "Paniers combinés",
    stock: 5,
    volume: "3 jus + 5 croquettes + 1L miel",
    featured: true
  },
  
  // Miel
  {
    id: "miel-naturel",
    name: "Miel Naturel",
    description: "Miel 100% naturel, récolté avec soin pour préserver toutes ses qualités nutritionnelles et sa saveur exceptionnelle.",
    price: 12.99,
    imageUrl: "/images/b1512975-7898-4bc6-a233-5676d676b6ac.png",
    category: "Miel",
    stock: 15,
    volume: "500ml",
    featured: true
  }
];

export const getProductById = (id: string): Product | undefined => {
  return products.find(product => product.id === id);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter(product => product.featured);
};

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter(product => product.category === category);
};

export const getAllCategories = (): string[] => {
  const categories = products.map(product => product.category);
  return [...new Set(categories)];
};
