import React from 'react';
import { motion } from 'framer-motion';

interface Wine {
  id: number;
  name: string;
  type: string;
  region: string;
  price: number;
  image: string;
  rating: number;
  caviste: string;
  distance: string;
}

interface WineCardProps {
  wine: Wine;
}

const WineCard: React.FC<WineCardProps> = ({ wine }) => {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      className="bg-white/95 backdrop-blur-sm rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all cursor-pointer"
    >
      <div className="relative h-48 md:h-64 overflow-hidden">
        <motion.img
          src={wine.image}
          alt={wine.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
        />
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4"
        >
          <div className="flex items-center space-x-2 text-white">
            <svg className="w-5 h-5 text-[#FFD700]" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="font-semibold">{wine.rating}</span>
          </div>
        </motion.div>
        <div className="absolute top-4 right-4 bg-[#8B0000]/90 text-white px-3 py-1 rounded-full text-sm font-semibold backdrop-blur-sm">
          {wine.type}
        </div>
      </div>
      
      <div className="p-4 md:p-5">
        <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-2">{wine.name}</h3>
        <p className="text-sm md:text-base text-gray-600 mb-3">{wine.region}</p>
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2 text-xs md:text-sm text-gray-500">
            <svg className="w-3 h-3 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="truncate max-w-[100px] md:max-w-none">{wine.caviste}</span>
            <span className="text-[#8B0000] font-semibold">• {wine.distance}</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between gap-2">
          <div className="text-xl md:text-2xl font-bold text-[#8B0000]">
            {wine.price.toFixed(2)} €
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="bg-gradient-to-r from-[#8B0000] to-[#A52A2A] text-white px-4 md:px-6 py-2 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all text-sm md:text-base whitespace-nowrap"
          >
            Réserver
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default WineCard;
