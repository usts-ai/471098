import React from 'react';
import { motion } from 'framer-motion';

interface CategoryFilterProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

const categories = [
  { id: 'tous', label: 'Tous', icon: '🍷' },
  { id: 'rouge', label: 'Rouge', icon: '🍷' },
  { id: 'blanc', label: 'Blanc', icon: '🥂' },
  { id: 'rosé', label: 'Rosé', icon: '🍾' },
  { id: 'effervescent', label: 'Effervescent', icon: '🥂' }
];

const CategoryFilter: React.FC<CategoryFilterProps> = ({ selectedCategory, onSelectCategory }) => {
  return (
    <div className="flex space-x-3 overflow-x-auto pb-2 scrollbar-hide">
      {categories.map((category) => (
        <motion.button
          key={category.id}
          onClick={() => onSelectCategory(category.id)}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          className={`flex items-center space-x-2 px-4 md:px-6 py-2 md:py-3 rounded-full font-semibold whitespace-nowrap transition-all text-sm md:text-base ${
            selectedCategory === category.id
              ? 'bg-gradient-to-r from-[#FFD700] to-[#FFA500] text-[#8B0000] shadow-lg'
              : 'bg-white/20 text-white backdrop-blur-sm hover:bg-white/30'
          }`}
        >
          <span className="text-xl">{category.icon}</span>
          <span>{category.label}</span>
        </motion.button>
      ))}
    </div>
  );
};

export default CategoryFilter;
