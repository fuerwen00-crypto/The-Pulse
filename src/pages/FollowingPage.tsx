import React from 'react';
import { MOCK_POSTS } from '../mockData';
import { PostCard } from '../components/PostCard';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { Heart, MessageCircle, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export function FollowingPage() {
  // Filter posts from authors being followed
  const followingPosts = MOCK_POSTS.filter(post => post.author.isFollowing);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-[1200px] mx-auto space-y-12 pb-20"
    >
      <header className="space-y-2">
        <h1 className="text-4xl font-extrabold tracking-tight text-on-surface">Following</h1>
        <p className="text-on-surface-variant font-medium">Curated updates from your creative circle.</p>
      </header>

      <div className="space-y-24">
        {followingPosts.map((post) => (
          <motion.div 
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col md:flex-row gap-12 items-center"
          >
            <div className="w-full md:w-3/5">
              <div className="relative group overflow-hidden rounded-3xl whisper-shadow aspect-[16/10]">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                  <button className="bg-white/20 backdrop-blur-xl p-3 rounded-full text-white hover:bg-white/40 transition-colors">
                    <Star className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
            
            <div className="w-full md:w-2/5 space-y-8 md:pl-4">
              <div className="flex items-center gap-4">
                <Link to="/profile" className="w-12 h-12 rounded-full bg-surface-container overflow-hidden ring-2 ring-primary/20 hover:ring-primary transition-all">
                  <img src={post.author.avatar} alt={post.author.name} className="w-full h-full object-cover" />
                </Link>
                <div>
                  <Link to="/profile" className="font-bold text-base text-on-surface hover:text-primary transition-colors">{post.author.name}</Link>
                  <p className="text-[10px] text-on-surface-variant uppercase tracking-widest font-bold">{post.timestamp} • {post.location || 'Global'}</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <h2 className="text-4xl font-black leading-[1.1] tracking-tight text-on-surface">{post.title}</h2>
                <p className="text-on-surface-variant leading-relaxed text-lg line-clamp-3">
                  {post.content}
                </p>
              </div>

              <div className="flex items-center gap-6 pt-4">
                <Link 
                  to={`/post/${post.id}`}
                  className="primary-gradient text-on-primary px-10 py-4 rounded-full font-bold text-sm shadow-xl shadow-primary/20 hover:scale-105 transition-transform active:scale-95"
                >
                  View Insight
                </Link>
                <div className="flex gap-6 text-on-surface-variant">
                  <button className="flex items-center gap-2 text-sm font-bold hover:text-primary transition-colors">
                    <Heart className="w-5 h-5" /> {post.likes}
                  </button>
                  <button className="flex items-center gap-2 text-sm font-bold hover:text-tertiary transition-colors">
                    <MessageCircle className="w-5 h-5" /> {post.comments}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

