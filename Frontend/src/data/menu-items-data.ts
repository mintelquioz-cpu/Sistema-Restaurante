import { MenuItem } from '../types/menu';

// Datos del menú para el panel de administrador (sin traducciones)
export const menuItemsData: MenuItem[] = [
  // Ceviches
  {
    id: '1',
    name: 'Ceviche de Camarón',
    description: 'Camarones frescos marinados en limón con cilantro, cebolla morada y chile serrano',
    price: 52000,
    category: 'Ceviches',
    image: 'https://images.unsplash.com/photo-1703876087427-0dbe3323711b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaHJpbXAlMjBjZXZpY2hlJTIwc2VhZm9vZHxlbnwxfHx8fDE3NjQ1MzU3NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    available: true
  },
  {
    id: '2',
    name: 'Ceviche Mixto',
    description: 'Combinación de camarón, pulpo y pescado blanco en jugo de limón con aguacate',
    price: 58000,
    category: 'Ceviches',
    image: 'https://images.unsplash.com/photo-1514326640560-7d063f2e9b44?w=800&q=80',
    available: true
  },
  {
    id: '3',
    name: 'Ceviche de Pescado',
    description: 'Pescado blanco fresco en limón con cebolla, cilantro y ají amarillo',
    price: 48000,
    category: 'Ceviches',
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&q=80',
    available: true
  },
  // Arroces
  {
    id: '4',
    name: 'Arroz con Mariscos',
    description: 'Arroz amarillo con camarones, calamares, mejillones y almejas en salsa marinera',
    price: 65000,
    category: 'Arroces',
    image: 'https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=800&q=80',
    available: true
  },
  {
    id: '5',
    name: 'Paella de Mariscos',
    description: 'Arroz tradicional con camarones, mejillones, calamares y azafrán',
    price: 116000,
    category: 'Arroces',
    image: 'https://images.unsplash.com/photo-1554371650-4484f3a102f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYWVsbGElMjBzZWFmb29kJTIwcmljZXxlbnwxfHx8fDE3NjQ1MzU3Njd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    available: true,
    isPromotion: true,
    originalPrice: 130000
  },
  {
    id: '6',
    name: 'Arroz con Camarones',
    description: 'Camarones salteados con arroz al ajo y mantequilla, con toque de limón',
    price: 55000,
    category: 'Arroces',
    image: 'https://images.unsplash.com/photo-1633237308525-cd587cf71926?w=800&q=80',
    available: true
  },
  // Frituras
  {
    id: '7',
    name: 'Calamares Fritos',
    description: 'Aros de calamar empanizados crujientes con salsa tártara y limón',
    price: 42000,
    category: 'Frituras',
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&q=80',
    available: true
  },
  {
    id: '8',
    name: 'Cazón Frito',
    description: 'Filete de cazón empanizado acompañado de patacones y ensalada',
    price: 38000,
    category: 'Frituras',
    image: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=800&q=80',
    available: true
  },
  {
    id: '9',
    name: 'Camarones Apanados',
    description: 'Camarones grandes empanizados con coco, servidos con salsa agridulce',
    price: 52000,
    category: 'Frituras',
    image: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=800&q=80',
    available: true
  },
  // Sopas
  {
    id: '10',
    name: 'Sopa de Mariscos',
    description: 'Variedad de mariscos frescos en caldo de pescado con verduras y especias',
    price: 48000,
    category: 'Sopas',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&q=80',
    available: true
  },
  {
    id: '11',
    name: 'Consomé de Camarón',
    description: 'Caldo concentrado de camarón con verduras frescas y cilantro',
    price: 38000,
    category: 'Sopas',
    image: 'https://images.unsplash.com/photo-1588566565463-180a5b2090d2?w=800&q=80',
    available: true
  },
  // Cazuelas
  {
    id: '12',
    name: 'Cazuela de Mariscos',
    description: 'Mezcla de mariscos gratinados en salsa de queso y vino blanco',
    price: 72000,
    category: 'Cazuelas',
    image: 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=800&q=80',
    available: true,
    isPromotion: true,
    originalPrice: 85000
  },
  {
    id: '13',
    name: 'Langostinos al Ajillo',
    description: 'Langostinos grandes salteados en aceite de oliva con ajo y guindilla',
    price: 85000,
    category: 'Cazuelas',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&q=80',
    available: true
  },
  {
    id: '14',
    name: 'Pulpo a la Gallega',
    description: 'Pulpo tierno sobre cama de papas con pimentón dulce y aceite de oliva',
    price: 68000,
    category: 'Cazuelas',
    image: 'https://images.unsplash.com/photo-1604909052743-94e838986d24?w=800&q=80',
    available: true
  },
  // Bebidas
  {
    id: '15',
    name: 'Limonada Natural',
    description: 'Limonada recién hecha con limones frescos, sin azúcar añadida',
    price: 8000,
    category: 'Bebidas',
    image: 'https://images.unsplash.com/photo-1523677011781-c91d1bbe2f83?w=800&q=80',
    available: true
  },
  {
    id: '16',
    name: 'Cerveza Nacional',
    description: 'Cerveza colombiana fría, varias marcas disponibles',
    price: 6000,
    category: 'Bebidas',
    image: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=800&q=80',
    available: true
  },
  {
    id: '17',
    name: 'Agua Embotellada',
    description: 'Agua mineral natural embotellada 500ml',
    price: 4000,
    category: 'Bebidas',
    image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=800&q=80',
    available: true
  },
  {
    id: '18',
    name: 'Jugo Natural',
    description: 'Jugos de frutas tropicales: mango, lulo, mora, maracuyá',
    price: 9000,
    category: 'Bebidas',
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=800&q=80',
    available: true
  }
];
