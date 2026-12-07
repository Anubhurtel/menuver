export interface Food {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  categoryId: number;
  isVegetarian: boolean;
  isPopular: boolean;
  preparationTime: number;
  isAvailable: boolean;
  badge?: string;
}

export interface Category {
  id: number;
  name: string;
  icon: string;
}

export interface CartItem {
  food: Food;
  quantity: number;
}

export type FulfillmentType = 'delivery' | 'pickup';

export interface CustomerDetails {
  fullName: string;
  phone: string;
  email: string;
  address?: string;
  instructions?: string;
}

export interface Order {
  id: string;
  customer: CustomerDetails;
  fulfillmentType: FulfillmentType;
  paymentMethod: 'cash';
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  tax: number;
  total: number;
  createdAt: string;
  status: 'confirmed';
}
