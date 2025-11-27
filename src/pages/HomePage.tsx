import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import WineCard from '../components/WineCard';
import CavisteCard from '../components/CavisteCard';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';

const HomePage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('tous');

  const wines = [
    {
      id: 1,
      name: 'Château Margaux 2018',
      type: 'Rouge',
      region: 'Bordeaux',
      price: 89.90,
      image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&h=600&fit=crop',
      rating: 4.8,
      caviste: 'Caviste du Centre',
      distance: '0.8 km'
    },
    {
      id: 2,
      name: 'Domaine de la Romanée-Conti',
      type: 'Rouge',
      region: 'Bourgogne',
      price: 125.00,
      image: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400&h=600&fit=crop',
      rating: 4.9,
      caviste: 'Cave des Vins',
      distance: '1.2 km'
    },
    {
      id: 3,
      name: 'Champagne Dom Pérignon',
      type: 'Effervescent',
      region: 'Champagne',
      price: 199.00,
      image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=600&fit=crop',
      rating: 4.7,
      caviste: 'Caviste Premium',
      distance: '2.1 km'
    },
    {
      id: 4,
      name: 'Sancerre Blanc',
      type: 'Blanc',
      region: 'Loire',
      price: 24.90,
      image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=400&h=600&fit=crop',
      rating: 4.6,
      caviste: 'Vins & Découvertes',
      distance: '0.5 km'
    },
    {
      id: 5,
      name: 'Côtes du Rhône',
      type: 'Rouge',
      region: 'Rhône',
      price: 18.50,
      image: 'https://images.unsplash.com/photo-1547595628-c1a5b8253b14?w=400&h=600&fit=crop',
      rating: 4.5,
      caviste: 'Caviste du Centre',
      distance: '0.8 km'
    },
    {
      id: 6,
      name: 'Muscadet Sèvre et Maine',
      type: 'Blanc',
      region: 'Loire',
      price: 12.90,
      image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&h=600&fit=crop',
      rating: 4.4,
      caviste: 'Vins & Découvertes',
      distance: '0.5 km'
    }
  ];

  const cavistes = [
    {
      id: 1,
      name: 'Caviste du Centre',
      address: '15 Rue de la République',
      distance: '0.8 km',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1556910096-6f5e72db6803?w=400&h=300&fit=crop',
      winesCount: 245,
      open: true
    },
    {
      id: 2,
      name: 'Cave des Vins',
      address: '42 Avenue des Champs',
      distance: '1.2 km',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400&h=300&fit=crop',
      winesCount: 312,
      open: true
    },
    {
      id: 3,
      name: 'Vins & Découvertes',
      address: '8 Place du Marché',
      distance: '0.5 km',
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=300&fit=crop',
      winesCount: 189,
      open: true
    }
  ];

  const filteredWines = selectedCategory === 'tous' 
    ? wines 
    : wines.filter(wine => wine.type.toLowerCase() === selectedCategory.toLowerCase());

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#8B0000] via-[#A52A2A] to-[#8B0000]">
      <Header />
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="container mx-auto px-4 pb-20"
      >
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center py-6 md:py-8 px-4"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Découvrez les meilleurs vins
          </h1>
          <p className="text-lg md:text-xl text-white/90">
            Chez vos cavistes locaux
          </p>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <SearchBar />
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="my-6"
        >
          <CategoryFilter
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mb-8"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 px-2">Cavistes à proximité</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8 px-2">
            {cavistes.map((caviste, index) => (
              <motion.div
                key={caviste.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
              >
                <CavisteCard caviste={caviste} />
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 px-2">Sélection de vins</h2>
          <AnimatePresence mode="wait">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 px-2">
              {filteredWines.map((wine, index) => (
                <motion.div
                  key={wine.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.1, duration: 0.3 }}
                  layout
                >
                  <WineCard wine={wine} />
                </motion.div>
              ))}
            </div>
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default HomePage;
