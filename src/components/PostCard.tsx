import React from 'react';
import { Heart, MessageCircle, MoreHorizontal } from 'lucide-react';
import { Post } from '../types';
import { cn } from '../lib/utils';
import { Link } from 'react-router-dom';

interface PostCardProps {
  post: Post;
  className?: string;
}

export function PostCard({ post, className }: PostCardProps) {
  return (
    <div className={cn("group cursor-pointer masonry-item mb-6", className)}>
      <Link to={`/post/${post.id}`} className="block bg-surface-container-lowest rounded-lg overflow-hidden transition-all duration-300 hover:scale-[1.02] whisper-shadow">
        <div className="relative">
          <img 
            src={post.image} 
            alt={post.title} 
            className="w-full h-auto object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
            <button className="p-2 bg-white/60 backdrop-blur-md rounded-full text-on-surface hover:text-primary transition-colors">
              <Heart className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div className="p-4">
          <h3 className="font-headline font-bold text-base mb-2 group-hover:text-primary transition-colors line-clamp-2">
            {post.title}
          </h3>
          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center gap-2">
              <img src={post.author.avatar} alt={post.author.name} className="w-6 h-6 rounded-full object-cover" />
              <span className="text-xs font-medium text-on-surface-variant">{post.author.name}</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-on-surface-variant">
              <span className="flex items-center gap-1">
                <Heart className="w-3.5 h-3.5 fill-current text-primary" /> 
                {post.likes}
              </span>
              <span className="flex items-center gap-1">
                <MessageCircle className="w-3.5 h-3.5" /> 
                {post.comments}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
