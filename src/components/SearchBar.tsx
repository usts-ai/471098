import React, { useState } from 'react';
import { motion } from 'framer-motion';

const SearchBar: React.FC = () => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <motion.div
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="relative"
    >
      <motion.div
        animate={{
          scale: isFocused ? 1.02 : 1,
          boxShadow: isFocused
            ? '0 10px 40px rgba(255, 215, 0, 0.3)'
            : '0 4px 20px rgba(0, 0, 0, 0.1)'
        }}
        className="relative"
      >
        <input
          type="text"
          placeholder="Rechercher un vin, un millésime, une région..."
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="w-full px-4 md:px-6 py-3 md:py-4 pl-12 md:pl-14 rounded-2xl bg-white/95 backdrop-blur-sm border-2 border-white/50 focus:border-[#FFD700] focus:outline-none text-gray-800 placeholder-gray-400 text-base md:text-lg transition-all"
        />
        <motion.div
          animate={{ rotate: isFocused ? 15 : 0 }}
          className="absolute left-3 md:left-4 top-1/2 transform -translate-y-1/2"
        >
          <svg className="w-5 h-5 md:w-6 md:h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </motion.div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 px-4 md:px-6 py-2 bg-gradient-to-r from-[#8B0000] to-[#A52A2A] text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all text-sm md:text-base"
        >
          <span className="hidden sm:inline">Rechercher</span>
          <span className="sm:hidden">🔍</span>
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default SearchBar;
