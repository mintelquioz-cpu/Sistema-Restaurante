export type Category = 'entradas' | 'platos-fuertes' | 'bebidas' | 'postres';

export interface Dish {
  id: string;
  name: {
    es: string;
    en: string;
  };
  description: {
    es: string;
    en: string;
  };
  ingredients: {
    es: string[];
    en: string[];
  };
  allergies?: {
    es: string[];
    en: string[];
  };
  price: number;
  image: string;
  category: Category;
  isPromotion?: boolean;
  originalPrice?: number;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  available: boolean;
  isPromotion?: boolean;
  originalPrice?: number;
}

export interface RestaurantInfo {
  schedule: {
    es: string;
    en: string;
  };
  address: {
    es: string;
    en: string;
  };
  contact: {
    phone: string;
    email: string;
  };
}