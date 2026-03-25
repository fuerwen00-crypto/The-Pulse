import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Heart, Star, MessageCircle, Share2, ChevronLeft, ChevronRight, X, MoreHorizontal } from 'lucide-react';
import { MOCK_POSTS, MOCK_USER } from '../mockData';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export function PostDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = MOCK_POSTS.find(p => p.id === id) || MOCK_POSTS[0];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = post.images || [post.image];

  const nextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleClose = () => {
    navigate(-1);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={handleClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="relative w-full max-w-7xl h-full max-h-[90vh] bg-surface-container-lowest rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button 
          onClick={handleClose}
          className="absolute top-6 right-6 z-50 p-2 bg-black/10 hover:bg-black/20 rounded-full transition-colors md:hidden"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Left Side: Image Carousel */}
        <div className="relative flex-1 bg-black flex items-center justify-center overflow-hidden group">
          <AnimatePresence mode="wait">
            <motion.img 
              key={currentImageIndex}
              src={images[currentImageIndex]} 
              alt={post.title} 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </AnimatePresence>
          
          <div className="absolute top-6 right-6 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-white z-10">
            {currentImageIndex + 1}/{images.length}
          </div>

          {images.length > 1 && (
            <>
              <div className="absolute inset-x-0 bottom-6 flex justify-center gap-1.5 z-10">
                {images.map((_, i) => (
                  <div 
                    key={i} 
                    className={cn(
                      "w-1.5 h-1.5 rounded-full transition-all duration-300",
                      i === currentImageIndex ? "bg-white w-4" : "bg-white/40"
                    )}
                  ></div>
                ))}
              </div>
              <button 
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-white hover:bg-black/40 z-10"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button 
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-white hover:bg-black/40 z-10"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}
        </div>

        {/* Right Side: Content & Comments */}
        <div className="w-full md:w-[450px] flex flex-col bg-surface-container-lowest border-l border-surface-container/10">
          {/* Author Header */}
          <div className="p-6 border-b border-surface-container/10 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <Link to="/profile" className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-primary/10">
                <img src={post.author.avatar} alt={post.author.name} className="w-full h-full object-cover" />
              </Link>
              <div>
                <Link to="/profile" className="font-bold text-sm text-on-surface hover:text-primary transition-colors">{post.author.name}</Link>
                <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">Followed</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="bg-primary text-on-primary px-5 py-1.5 rounded-full text-xs font-bold hover:opacity-90 transition-opacity">
                Follow
              </button>
              <button className="p-2 text-on-surface-variant hover:bg-surface-container rounded-full transition-colors">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
            <div className="space-y-4">
              <h1 className="text-xl font-black tracking-tight text-on-surface leading-tight">
                {post.title}
              </h1>
              <p className="text-sm text-on-surface leading-relaxed whitespace-pre-wrap">
                {post.content}
              </p>
              <div className="flex flex-wrap gap-2">
                {post.tags.map(tag => (
                  <span key={tag} className="text-primary font-bold text-xs">#{tag}</span>
                ))}
              </div>
              <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">
                Edited {post.timestamp} • {post.location || 'Global'}
              </p>
            </div>

            <div className="pt-6 border-t border-surface-container/10 space-y-6">
              <h3 className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Comments ({post.comments})</h3>
              
              <div className="space-y-6">
                {[1, 2, 3].map((_, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-surface-container overflow-hidden shrink-0">
                      <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-on-surface">User_{i+1}</span>
                        <span className="text-[10px] text-on-surface-variant font-medium">{i+1}h ago</span>
                      </div>
                      <p className="text-xs text-on-surface-variant leading-relaxed">
                        This is an amazing insight! Love the composition and the colors used here.
                      </p>
                      <div className="flex items-center gap-4 pt-1">
                        <button className="text-[10px] font-bold text-on-surface-variant hover:text-primary transition-colors">Reply</button>
                        <button className="flex items-center gap-1 text-[10px] text-on-surface-variant">
                          <Heart className="w-3 h-3" /> 12
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Action Bar */}
          <div className="p-6 border-t border-surface-container/10 space-y-4 shrink-0 bg-surface-container-lowest">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-5">
                <button className="flex flex-col items-center gap-1 group">
                  <Heart className="w-6 h-6 text-on-surface-variant group-hover:text-primary transition-colors" />
                  <span className="text-[10px] font-bold text-on-surface-variant">{post.likes}</span>
                </button>
                <button className="flex flex-col items-center gap-1 group">
                  <Star className="w-6 h-6 text-on-surface-variant group-hover:text-tertiary transition-colors" />
                  <span className="text-[10px] font-bold text-on-surface-variant">2.1k</span>
                </button>
                <button className="flex flex-col items-center gap-1 group">
                  <MessageCircle className="w-6 h-6 text-on-surface-variant group-hover:text-on-surface transition-colors" />
                  <span className="text-[10px] font-bold text-on-surface-variant">{post.comments}</span>
                </button>
              </div>
              <button className="p-2 text-on-surface-variant hover:bg-surface-container rounded-full transition-colors">
                <Share2 className="w-6 h-6" />
              </button>
            </div>

            <div className="relative flex items-center gap-3">
              <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 ring-1 ring-surface-container">
                <img src={MOCK_USER.avatar} alt="Me" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 relative">
                <input 
                  type="text" 
                  placeholder="Say something..." 
                  className="w-full bg-surface-container-high border-none rounded-full py-2.5 pl-4 pr-12 text-xs focus:ring-1 focus:ring-primary/20"
                />
                <button className="absolute right-4 top-1/2 -translate-y-1/2 text-primary font-bold text-xs">Post</button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
