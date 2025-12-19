import { Dish, RestaurantInfo } from '../types/menu';

export const menuData: Dish[] = [
  // Entradas
  {
    id: '1',
    name: {
      es: 'Ceviche de Camarón',
      en: 'Shrimp Ceviche'
    },
    description: {
      es: 'Camarones frescos marinados en limón con cilantro, cebolla morada y chile serrano',
      en: 'Fresh shrimp marinated in lime with cilantro, red onion and serrano pepper'
    },
    ingredients: {
      es: ['Camarón', 'Limón', 'Cilantro', 'Cebolla morada', 'Chile serrano', 'Aguacate'],
      en: ['Shrimp', 'Lime', 'Cilantro', 'Red onion', 'Serrano pepper', 'Avocado']
    },
    allergies: {
      es: ['Mariscos'],
      en: ['Shellfish']
    },
    price: 52000,
    image: 'https://images.unsplash.com/photo-1703876087427-0dbe3323711b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaHJpbXAlMjBjZXZpY2hlJTIwc2VhZm9vZHxlbnwxfHx8fDE3NjQ1MzU3NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'entradas'
  },
  {
    id: '2',
    name: {
      es: 'Ostiones Frescos',
      en: 'Fresh Oysters'
    },
    description: {
      es: 'Media docena de ostiones frescos servidos con limón y salsa mignonette',
      en: 'Half dozen fresh oysters served with lemon and mignonette sauce'
    },
    ingredients: {
      es: ['Ostiones', 'Limón', 'Salsa mignonette', 'Hielo'],
      en: ['Oysters', 'Lemon', 'Mignonette sauce', 'Ice']
    },
    allergies: {
      es: ['Mariscos'],
      en: ['Shellfish']
    },
    price: 68000,
    image: 'https://images.unsplash.com/photo-1757961048415-3f965cd2c802?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxveXN0ZXJzJTIwZnJlc2glMjBzZWFmb29kfGVufDF8fHx8MTc2NDUzNTc2N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'entradas',
    isPromotion: true,
    originalPrice: 80000
  },
  // Platos Fuertes
  {
    id: '3',
    name: {
      es: 'Pescado a la Parrilla',
      en: 'Grilled Fish'
    },
    description: {
      es: 'Filete de pescado fresco a la parrilla con mantequilla de limón y hierbas, acompañado de arroz y ensalada',
      en: 'Fresh grilled fish fillet with lemon herb butter, served with rice and salad'
    },
    ingredients: {
      es: ['Pescado fresco', 'Mantequilla', 'Limón', 'Hierbas', 'Arroz', 'Vegetales'],
      en: ['Fresh fish', 'Butter', 'Lemon', 'Herbs', 'Rice', 'Vegetables']
    },
    allergies: {
      es: ['Pescado', 'Lácteos'],
      en: ['Fish', 'Dairy']
    },
    price: 92000,
    image: 'https://images.unsplash.com/photo-1614549150185-8f85229ff291?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwZmlzaCUyMHNlYWZvb2R8ZW58MXx8fHwxNzY0NTM1NzY2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'platos-fuertes'
  },
  {
    id: '4',
    name: {
      es: 'Paella de Mariscos',
      en: 'Seafood Paella'
    },
    description: {
      es: 'Arroz tradicional con camarones, mejillones, calamares y azafrán',
      en: 'Traditional rice with shrimp, mussels, squid and saffron'
    },
    ingredients: {
      es: ['Arroz', 'Camarones', 'Mejillones', 'Calamares', 'Azafrán', 'Pimientos', 'Guisantes'],
      en: ['Rice', 'Shrimp', 'Mussels', 'Squid', 'Saffron', 'Peppers', 'Peas']
    },
    allergies: {
      es: ['Mariscos', 'Moluscos'],
      en: ['Shellfish', 'Mollusks']
    },
    price: 116000,
    image: 'https://images.unsplash.com/photo-1554371650-4484f3a102f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYWVsbGElMjBzZWFmb29kJTIwcmljZXxlbnwxfHx8fDE3NjQ1MzU3Njd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'platos-fuertes'
  },
  {
    id: '5',
    name: {
      es: 'Tacos de Pescado',
      en: 'Fish Tacos'
    },
    description: {
      es: 'Tres tacos de pescado empanizado con repollo, crema de chipotle y pico de gallo',
      en: 'Three battered fish tacos with cabbage, chipotle cream and pico de gallo'
    },
    ingredients: {
      es: ['Pescado', 'Tortillas de maíz', 'Repollo', 'Crema de chipotle', 'Pico de gallo'],
      en: ['Fish', 'Corn tortillas', 'Cabbage', 'Chipotle cream', 'Pico de gallo']
    },
    allergies: {
      es: ['Pescado', 'Gluten', 'Lácteos'],
      en: ['Fish', 'Gluten', 'Dairy']
    },
    price: 64000,
    image: 'https://images.unsplash.com/photo-1611262359546-64e2822b2ab5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXNoJTIwdGFjb3MlMjBzZWFmb29kfGVufDF8fHx8MTc2NDUzNTc2OHww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'platos-fuertes',
    isPromotion: true,
    originalPrice: 76000
  },
  {
    id: '10',
    name: {
      es: 'Langosta al Ajillo',
      en: 'Garlic Butter Lobster'
    },
    description: {
      es: 'Langosta fresca bañada en mantequilla de ajo y perejil, servida con papas',
      en: 'Fresh lobster bathed in garlic butter and parsley, served with potatoes'
    },
    ingredients: {
      es: ['Langosta', 'Mantequilla', 'Ajo', 'Perejil', 'Papas', 'Limón'],
      en: ['Lobster', 'Butter', 'Garlic', 'Parsley', 'Potatoes', 'Lemon']
    },
    allergies: {
      es: ['Mariscos', 'Lácteos'],
      en: ['Shellfish', 'Dairy']
    },
    price: 184000,
    image: 'https://images.unsplash.com/photo-1629407119729-103d0d8ab78e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2JzdGVyJTIwc2VhZm9vZCUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzY0NTM1NzY2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'platos-fuertes'
  },
  // Bebidas
  {
    id: '6',
    name: {
      es: 'Margarita Clásica',
      en: 'Classic Margarita'
    },
    description: {
      es: 'Tequila premium, triple sec, jugo de limón fresco y sal de mar',
      en: 'Premium tequila, triple sec, fresh lime juice and sea salt'
    },
    ingredients: {
      es: ['Tequila', 'Triple sec', 'Limón', 'Sal de mar', 'Hielo'],
      en: ['Tequila', 'Triple sec', 'Lime', 'Sea salt', 'Ice']
    },
    price: 36000,
    image: 'https://images.unsplash.com/photo-1541976076758-347942db1975?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJnYXJpdGElMjBjb2NrdGFpbCUyMGRyaW5rfGVufDF8fHx8MTc2NDUzNTc2OXww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'bebidas'
  },
  {
    id: '7',
    name: {
      es: 'Coctel de Camarón',
      en: 'Shrimp Cocktail'
    },
    description: {
      es: 'Camarones en salsa de tomate picante con aguacate, cebolla y cilantro',
      en: 'Shrimp in spicy tomato sauce with avocado, onion and cilantro'
    },
    ingredients: {
      es: ['Camarones', 'Jugo de tomate', 'Aguacate', 'Cebolla', 'Cilantro', 'Salsa picante'],
      en: ['Shrimp', 'Tomato juice', 'Avocado', 'Onion', 'Cilantro', 'Hot sauce']
    },
    allergies: {
      es: ['Mariscos'],
      en: ['Shellfish']
    },
    price: 48000,
    image: 'https://images.unsplash.com/photo-1683170274714-0a4c861203f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWFmb29kJTIwY29ja3RhaWwlMjBkcmlua3xlbnwxfHx8fDE3NjQ1MzU3Njd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'bebidas'
  },
  // Postres
  {
    id: '8',
    name: {
      es: 'Flan de Coco',
      en: 'Coconut Flan'
    },
    description: {
      es: 'Suave flan de coco con caramelo y ralladura de coco tostado',
      en: 'Smooth coconut flan with caramel and toasted coconut flakes'
    },
    ingredients: {
      es: ['Leche de coco', 'Huevos', 'Azúcar', 'Vainilla', 'Coco rallado'],
      en: ['Coconut milk', 'Eggs', 'Sugar', 'Vanilla', 'Shredded coconut']
    },
    allergies: {
      es: ['Lácteos', 'Huevo'],
      en: ['Dairy', 'Egg']
    },
    price: 28000,
    image: 'https://images.unsplash.com/photo-1761315631288-9d1f5e2e4430?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2NvbnV0JTIwZGVzc2VydCUyMHRyb3BpY2FsfGVufDF8fHx8MTc2NDUzNTc2OXww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'postres'
  },
  {
    id: '9',
    name: {
      es: 'Pastel Tres Leches Tropical',
      en: 'Tropical Tres Leches Cake'
    },
    description: {
      es: 'Bizcocho empapado en tres leches con coco y frutas tropicales',
      en: 'Sponge cake soaked in three milks with coconut and tropical fruits'
    },
    ingredients: {
      es: ['Bizcocho', 'Leche evaporada', 'Leche condensada', 'Crema', 'Coco', 'Frutas tropicales'],
      en: ['Sponge cake', 'Evaporated milk', 'Condensed milk', 'Cream', 'Coconut', 'Tropical fruits']
    },
    allergies: {
      es: ['Lácteos', 'Gluten', 'Huevo'],
      en: ['Dairy', 'Gluten', 'Egg']
    },
    price: 32000,
    image: 'https://images.unsplash.com/photo-1593249730390-0fcdfc156046?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGRlc3NlcnR8ZW58MXx8fHwxNzY0NTM1NzY5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'postres',
    isPromotion: true,
    originalPrice: 40000
  }
];

export const restaurantInfo: RestaurantInfo = {
  schedule: {
    es: 'Lunes a Domingo: 11:00 AM - 10:00 PM',
    en: 'Monday to Sunday: 11:00 AM - 10:00 PM'
  },
  address: {
    es: 'Malecón Costero 456, Puerto Paraíso',
    en: '456 Coastal Boardwalk, Paradise Port'
  },
  contact: {
    phone: '+1 (555) 789-0123',
    email: 'info@mariscosdelpuerto.com'
  }
};