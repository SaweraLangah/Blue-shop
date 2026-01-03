export interface Product {
  id: number;
  title: string;
  price: number;
  category: 'Electronics' | 'Fashion' | 'Home' | 'Beauty';
  rating: number;
  badge?: 'New' | 'Sale';
  image: string;
  description: string;
  specs: Record<string, string>;
}

export interface CartItem extends Product {
  quantity: number;
}