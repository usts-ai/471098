import React from 'react';
import { motion } from 'framer-motion';

interface Caviste {
  id: number;
  name: string;
  address: string;
  distance: string;
  rating: number;
  image: string;
  winesCount: number;
  open: boolean;
}

interface CavisteCardProps {
  caviste: Caviste;
}

const CavisteCard: React.FC<CavisteCardProps> = ({ caviste }) => {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      className="bg-white/95 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer"
    >
      <div className="relative h-32 md:h-40 overflow-hidden">
        <motion.img
          src={caviste.image}
          alt={caviste.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
        />
        <div className="absolute top-3 right-3">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className={`px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm ${
              caviste.open
                ? 'bg-green-500/90 text-white'
                : 'bg-red-500/90 text-white'
            }`}
          >
            {caviste.open ? 'Ouvert' : 'Fermé'}
          </motion.div>
        </div>
      </div>
      
      <div className="p-3 md:p-4">
        <h3 className="text-base md:text-lg font-bold text-gray-800 mb-1">{caviste.name}</h3>
        <p className="text-xs md:text-sm text-gray-600 mb-3 line-clamp-2">{caviste.address}</p>
        
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-1">
            <svg className="w-3 h-3 md:w-4 md:h-4 text-[#FFD700]" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-xs md:text-sm font-semibold text-gray-700">{caviste.rating}</span>
          </div>
          <div className="flex items-center space-x-1 md:space-x-2 text-xs md:text-sm text-gray-600">
            <svg className="w-3 h-3 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="text-[#8B0000] font-semibold">{caviste.distance}</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between text-xs md:text-sm text-gray-600 mb-3">
          <span>{caviste.winesCount} vins disponibles</span>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full bg-gradient-to-r from-[#8B0000] to-[#A52A2A] text-white py-2 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all text-sm md:text-base"
        >
          Voir les vins
        </motion.button>
      </div>
    </motion.div>
  );
};

export default CavisteCard;
