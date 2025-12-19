import { Sparkles } from 'lucide-react';

interface PromotionBannerProps {
  language: 'es' | 'en';
}

export function PromotionBanner({ language }: PromotionBannerProps) {
  const title = language === 'es' ? '¡Promociones Especiales!' : 'Special Promotions!';
  const description =
    language === 'es'
      ? 'Descubre nuestras ofertas especiales del día'
      : 'Discover our special offers of the day';

  return (
    <div className="bg-gradient-to-r from-[#c9b079] to-[#d4c08f] text-white rounded-2xl p-6 shadow-lg">
      <div className="flex items-center gap-3 mb-2">
        <Sparkles className="w-6 h-6" />
        <h2>{title}</h2>
      </div>
      <p className="text-white/90">{description}</p>
    </div>
  );
}