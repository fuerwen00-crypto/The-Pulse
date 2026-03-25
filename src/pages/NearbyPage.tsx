import React from 'react';
import { MapPin, Filter, Navigation, Map as MapIcon } from 'lucide-react';
import { MOCK_POSTS } from '../mockData';
import { PostCard } from '../components/PostCard';
import { motion } from 'motion/react';

export function NearbyPage() {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.4 }}
      className="max-w-[1920px] mx-auto min-h-screen"
    >
      <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-primary font-bold mb-2">
            <MapPin className="w-4 h-4" />
            <span className="tracking-wide text-sm">CURRENTLY IN BERLIN, MITTE</span>
          </div>
          <h1 className="font-headline text-4xl font-extrabold text-on-surface tracking-tight">Nearby Pulses</h1>
          <p className="text-on-surface-variant mt-2 max-w-lg">Discover stories, hidden gems, and moments happening right around the corner.</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-surface-container-high px-4 py-2 rounded-full text-sm font-medium hover:bg-surface-container-highest transition-colors flex items-center gap-2">
            <Filter className="w-4 h-4" />
            Filter
          </button>
          <button className="bg-surface-container-high px-4 py-2 rounded-full text-sm font-medium hover:bg-surface-container-highest transition-colors flex items-center gap-2">
            Radius: 5km
            <Navigation className="w-4 h-4 rotate-45" />
          </button>
        </div>
      </header>

      <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6">
        {MOCK_POSTS.map((post, i) => (
          <div key={post.id} className="relative">
            <PostCard post={post} />
            <div className="absolute top-8 left-8 bg-white/90 backdrop-blur px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm z-10">
              <Navigation className="w-3 h-3 text-primary rotate-45 fill-current" />
              <span className="text-[10px] font-bold text-on-surface">{(i + 1) * 200}m away</span>
            </div>
          </div>
        ))}
      </div>

      <div className="fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 z-40">
        <button className="bg-on-surface text-surface px-6 py-3 rounded-full flex items-center gap-3 shadow-xl hover:scale-105 transition-transform active:scale-95 group">
          <MapIcon className="w-5 h-5 group-hover:rotate-12 transition-transform" />
          <span className="font-headline font-bold text-sm tracking-tight">Open Map View</span>
        </button>
      </div>
    </motion.div>
  );
}
