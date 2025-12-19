import { useState } from 'react';
import { Utensils, LogIn } from 'lucide-react';
import { LanguageSelector } from './LanguageSelector';
import { CategoryFilter } from './CategoryFilter';
import { DishCard } from './DishCard';
import { DishDetailModal } from './DishDetailModal';
import { PromotionBanner } from './PromotionBanner';
import { RestaurantInfo } from './RestaurantInfo';
import { useMenu } from '../contexts/MenuContext';
import { restaurantInfo } from '../data/menu-data';
import { MenuItem } from '../types/menu';

interface PublicMenuProps {
  onGoToLogin: () => void;
}

export function PublicMenu({ onGoToLogin }: PublicMenuProps) {
  const [language, setLanguage] = useState<'es' | 'en'>('es');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  
  const { menuItems } = useMenu();

  // Definir categorías con traducciones
  const categoryTranslations: Record<string, { es: string; en: string }> = {
    'Ceviches': { es: 'Ceviches', en: 'Ceviches' },
    'Arroces': { es: 'Arroces', en: 'Rice Dishes' },
    'Frituras': { es: 'Frituras', en: 'Fried Dishes' },
    'Sopas': { es: 'Sopas', en: 'Soups' },
    'Cazuelas': { es: 'Cazuelas', en: 'Casseroles' },
    'Bebidas': { es: 'Bebidas', en: 'Beverages' }
  };

  // Obtener categorías únicas de los platillos disponibles
  const uniqueCategories = Array.from(new Set(menuItems.filter(item => item.available).map(item => item.category)));
  
  const categories = uniqueCategories.map(cat => ({
    id: cat,
    label: categoryTranslations[cat] || { es: cat, en: cat }
  }));

  const filteredDishes =
    selectedCategory === 'all'
      ? menuItems.filter(item => item.available)
      : menuItems.filter(item => item.category === selectedCategory && item.available);

  const promotionalDishes = menuItems.filter((dish) => dish.isPromotion);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#c9b079]/10 to-white">
      {/* Header */}
      <header className="bg-[#1d2c3c] shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-[#c9b079] p-2 rounded-lg">
                <Utensils className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-white">
                  {language === 'es' ? 'Mariscos del Puerto' : 'Harbor Seafood'}
                </h1>
                <p className="text-[#c9b079] text-sm">
                  {language === 'es' ? 'Menú Digital' : 'Digital Menu'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <LanguageSelector currentLanguage={language} onLanguageChange={setLanguage} />
              <button
                onClick={onGoToLogin}
                className="bg-[#c9b079] hover:bg-[#b39d67] text-white px-4 py-2 rounded-full transition-colors flex items-center gap-2"
                title={language === 'es' ? 'Acceso de Trabajadores' : 'Staff Access'}
              >
                <LogIn className="w-4 h-4" />
                <span className="hidden sm:inline">
                  {language === 'es' ? 'Trabajadores' : 'Staff'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Promotion Banner */}
        {promotionalDishes.length > 0 && (
          <div className="mb-8">
            <PromotionBanner language={language} />
          </div>
        )}

        {/* Category Filter */}
        <div className="mb-8">
          <h2 className="text-gray-800 mb-4">
            {language === 'es' ? 'Nuestro Menú' : 'Our Menu'}
          </h2>
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            language={language}
          />
        </div>

        {/* Dishes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredDishes.map((dish) => (
            <DishCard
              key={dish.id}
              dish={dish}
              language={language}
              onClick={() => setSelectedDish(dish)}
            />
          ))}
        </div>

        {filteredDishes.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600">
              {language === 'es' 
                ? 'No hay platillos disponibles en esta categoría' 
                : 'No dishes available in this category'}
            </p>
          </div>
        )}

        {/* Restaurant Info */}
        <RestaurantInfo info={restaurantInfo} language={language} />
      </main>

      {/* Footer */}
      <footer className="bg-[#1d2c3c] text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2024 {language === 'es' ? 'Mariscos del Puerto' : 'Harbor Seafood'}. 
            {language === 'es' ? ' Todos los derechos reservados.' : ' All rights reserved.'}
          </p>
        </div>
      </footer>

      {/* Dish Detail Modal */}
      <DishDetailModal
        dish={selectedDish}
        language={language}
        onClose={() => setSelectedDish(null)}
      />
    </div>
  );
}