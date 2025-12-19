import { Category } from '../types/menu';

interface CategoryFilterProps {
  categories: { id: Category; label: { es: string; en: string } }[];
  selectedCategory: Category | 'all';
  onCategoryChange: (category: Category | 'all') => void;
  language: 'es' | 'en';
}

export function CategoryFilter({
  categories,
  selectedCategory,
  onCategoryChange,
  language
}: CategoryFilterProps) {
  const allLabel = language === 'es' ? 'Todos' : 'All';

  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      <button
        onClick={() => onCategoryChange('all')}
        className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
          selectedCategory === 'all'
            ? 'bg-[#c9b079] text-white'
            : 'bg-white text-gray-700 hover:bg-gray-100'
        }`}
      >
        {allLabel}
      </button>
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onCategoryChange(category.id)}
          className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
            selectedCategory === category.id
              ? 'bg-[#c9b079] text-white'
              : 'bg-white text-gray-700 hover:bg-gray-100'
          }`}
        >
          {category.label[language]}
        </button>
      ))}
    </div>
  );
}