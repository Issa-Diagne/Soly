
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  stock: number;
  volume: string;
  featured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
