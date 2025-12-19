import { Languages } from 'lucide-react';

interface LanguageSelectorProps {
  currentLanguage: 'es' | 'en';
  onLanguageChange: (lang: 'es' | 'en') => void;
}

export function LanguageSelector({ currentLanguage, onLanguageChange }: LanguageSelectorProps) {
  return (
    <div className="flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-md">
      <Languages className="w-5 h-5 text-gray-600" />
      <button
        onClick={() => onLanguageChange('es')}
        className={`px-3 py-1 rounded-full transition-colors ${
          currentLanguage === 'es'
            ? 'bg-[#c9b079] text-white'
            : 'text-gray-600 hover:bg-gray-100'
        }`}
      >
        ES
      </button>
      <button
        onClick={() => onLanguageChange('en')}
        className={`px-3 py-1 rounded-full transition-colors ${
          currentLanguage === 'en'
            ? 'bg-[#c9b079] text-white'
            : 'text-gray-600 hover:bg-gray-100'
        }`}
      >
        EN
      </button>
    </div>
  );
}