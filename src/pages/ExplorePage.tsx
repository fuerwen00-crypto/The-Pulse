import React from 'react';
import { MOCK_POSTS } from '../mockData';
import { PostCard } from '../components/PostCard';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

export function ExplorePage() {
  const categories = ['All', 'Lifestyle', 'Travel', 'Food', 'Design', 'Tech', 'Fashion'];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="max-w-[1920px] mx-auto"
    >
      <div className="flex gap-3 overflow-x-auto pb-6 no-scrollbar mb-8">
        {categories.map((cat, i) => (
          <button 
            key={cat}
            className={cn(
              "px-6 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all",
              i === 0 
                ? "bg-primary text-on-primary" 
                : "bg-secondary-container text-on-secondary-container hover:bg-surface-container-highest"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6">
        {MOCK_POSTS.map((post, i) => (
          <PostCard key={`${post.id}-${i}`} post={post} />
        ))}
        {/* Triple for visual density in demo */}
        {MOCK_POSTS.map((post, i) => (
          <PostCard key={`${post.id}-dup-${i}`} post={post} />
        ))}
        {MOCK_POSTS.map((post, i) => (
          <PostCard key={`${post.id}-trip-${i}`} post={post} />
        ))}
      </div>
    </motion.div>
  );
}
