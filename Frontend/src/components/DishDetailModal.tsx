import { MenuItem } from '../types/menu';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { X, Tag } from 'lucide-react';

interface DishDetailModalProps {
  dish: MenuItem | null;
  language: 'es' | 'en';
  onClose: () => void;
}

export function DishDetailModal({ dish, language, onClose }: DishDetailModalProps) {
  if (!dish) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="relative">
          <ImageWithFallback
            src={dish.image}
            alt={dish.name}
            className="w-full h-64 md:h-80 object-cover"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors"
          >
            <X className="w-6 h-6 text-gray-700" />
          </button>
          {dish.isPromotion && (
            <div className="absolute top-4 left-4 bg-red-500 text-white px-4 py-2 rounded-full flex items-center gap-2">
              <Tag className="w-5 h-5" />
              <span>{language === 'es' ? 'Promoción' : 'Promotion'}</span>
            </div>
          )}
        </div>

        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-gray-800 mb-1">{dish.name}</h2>
              <span className="inline-block bg-[#c9b079]/10 text-[#c9b079] px-3 py-1 rounded-full text-sm">
                {dish.category}
              </span>
            </div>
            <div className="text-right">
              {dish.isPromotion && dish.originalPrice && (
                <div className="text-gray-400 line-through text-sm">
                  ${dish.originalPrice.toLocaleString('es-CO')}
                </div>
              )}
              <div className="text-[#c9b079]">${dish.price.toLocaleString('es-CO')}</div>
            </div>
          </div>

          <p className="text-gray-600 mb-6">{dish.description}</p>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-blue-800 text-sm">
              {language === 'es' 
                ? 'Para ordenar este platillo, por favor informale al mesero.' 
                : 'To order this dish, please inform the waiter.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}