export interface MenuItem {
  id: number;
  name: string;
  price: number;
  description: string;
  category?: string;
  imageUrl?: string;
}

export interface Restaurant {
  id: number;
  name: string;
  imageUrl: string;
  cuisine: string[];
  rating: number;
  deliveryTime: string;
  deliveryFee: number;
  minimumOrder: number;
  menu: MenuItem[];
}

export interface CartItem extends MenuItem {
  quantity: number;
  restaurantId: number;
  restaurantName: string;
}

export interface CartContextType {
  cartItems: CartItem[];
  addItem: (item: MenuItem, restaurant: Restaurant) => void;
  removeItem: (itemId: number) => void;
  updateQuantity: (itemId: number, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}