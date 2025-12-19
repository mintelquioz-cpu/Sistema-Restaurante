import { MenuItem } from '../types/menu';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Tag } from 'lucide-react';

interface DishCardProps {
  dish: MenuItem;
  language: 'es' | 'en';
  onClick: () => void;
}

export function DishCard({ dish, language, onClick }: DishCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow cursor-pointer"
    >
      <div className="relative h-48">
        <ImageWithFallback
          src={dish.image}
          alt={dish.name}
          className="w-full h-full object-cover"
        />
        {dish.isPromotion && (
          <div className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-full flex items-center gap-1">
            <Tag className="w-4 h-4" />
            <span className="text-sm">{language === 'es' ? 'Promo' : 'Sale'}</span>
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="text-gray-800 mb-2">{dish.name}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {dish.description}
        </p>
        <div className="flex items-center justify-between">
          <div>
            {dish.isPromotion && dish.originalPrice && (
              <span className="text-gray-400 line-through text-sm mr-2">
                ${dish.originalPrice.toLocaleString('es-CO')}
              </span>
            )}
            <span className="text-[#c9b079]">${dish.price.toLocaleString('es-CO')}</span>
          </div>
        </div>
      </div>
    </div>
  );
}