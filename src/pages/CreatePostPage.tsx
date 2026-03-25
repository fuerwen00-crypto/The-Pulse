import React from 'react';
import { Upload, MapPin, Lock, Globe, X, Bold, Italic, Link as LinkIcon, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

export function CreatePostPage() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.5, ease: "circOut" }}
      className="max-w-4xl mx-auto py-8"
    >
      <div className="space-y-12">
        <div className="space-y-2 text-center">
          <h1 className="text-5xl font-black tracking-tighter text-on-surface">Create Post</h1>
          <p className="text-on-surface-variant font-medium">Share your vision with the world.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Media Upload Section */}
          <div className="md:col-span-12">
            <div className="group relative aspect-video w-full bg-surface-container-lowest border-2 border-dashed border-surface-container-highest rounded-3xl flex flex-col items-center justify-center gap-4 hover:border-primary/40 transition-all cursor-pointer overflow-hidden whisper-shadow">
              <div className="flex flex-col items-center text-center p-12 space-y-6 z-10">
                <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center">
                  <Upload className="w-10 h-10" />
                </div>
                <div className="space-y-2">
                  <p className="text-2xl font-black text-on-surface tracking-tight">Drag and drop high-res media</p>
                  <p className="text-sm text-on-surface-variant font-medium">PNG, JPG, MP4 up to 50MB</p>
                </div>
                <button className="mt-4 px-8 py-3 bg-primary text-on-primary rounded-full text-sm font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-all">
                  Select from device
                </button>
              </div>
              <div className="absolute inset-0 opacity-5 pointer-events-none">
                <img 
                  src="https://picsum.photos/seed/abstract/1200/600" 
                  alt="" 
                  className="w-full h-full object-cover grayscale"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>

          {/* Form Content Section */}
          <div className="md:col-span-7 space-y-8">
            <div className="bg-surface-container-lowest p-8 rounded-3xl space-y-8 whisper-shadow border border-surface-container/10">
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant ml-1">Headline</label>
                <input 
                  type="text" 
                  placeholder="Give your story a title..." 
                  className="w-full bg-surface-container-low border-none rounded-2xl px-5 py-5 text-2xl font-black placeholder:text-on-surface-variant/30 focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center ml-1">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant">Content & Caption</label>
                  <div className="flex gap-1">
                    <button className="p-2 text-on-surface-variant hover:text-primary transition-colors hover:bg-surface-container rounded-lg"><Bold className="w-4 h-4" /></button>
                    <button className="p-2 text-on-surface-variant hover:text-primary transition-colors hover:bg-surface-container rounded-lg"><Italic className="w-4 h-4" /></button>
                    <button className="p-2 text-on-surface-variant hover:text-primary transition-colors hover:bg-surface-container rounded-lg"><LinkIcon className="w-4 h-4" /></button>
                  </div>
                </div>
                <textarea 
                  rows={8}
                  placeholder="What's on your mind? Use @ to mention people or communities."
                  className="w-full bg-surface-container-low border-none rounded-2xl px-5 py-5 text-base leading-relaxed placeholder:text-on-surface-variant/30 focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                />
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant ml-1">Hashtags</label>
                <div className="flex flex-wrap gap-2 p-4 bg-surface-container-low rounded-2xl">
                  <span className="px-4 py-1.5 bg-primary/10 text-primary text-xs font-bold rounded-full flex items-center gap-2">
                    #photography <X className="w-3 h-3 cursor-pointer" />
                  </span>
                  <span className="px-4 py-1.5 bg-primary/10 text-primary text-xs font-bold rounded-full flex items-center gap-2">
                    #streetstyle <X className="w-3 h-3 cursor-pointer" />
                  </span>
                  <input 
                    type="text" 
                    placeholder="Add tag..." 
                    className="bg-transparent border-none focus:ring-0 text-xs py-1 px-2 w-24 font-bold"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Settings Section */}
          <div className="md:col-span-5 space-y-8">
            <div className="bg-surface-container-lowest p-8 rounded-3xl space-y-8 whisper-shadow border border-surface-container/10">
              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant ml-1">Location</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant w-4 h-4" />
                  <input 
                    type="text" 
                    placeholder="Search location..." 
                    className="w-full pl-12 pr-4 py-4 bg-surface-container-low border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden aspect-video bg-surface-container-high relative border border-surface-container/10">
                  <img 
                    src="https://picsum.photos/seed/map/400/300?grayscale" 
                    alt="Map" 
                    className="w-full h-full object-cover opacity-60"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center animate-pulse">
                      <MapPin className="text-primary w-6 h-6 fill-current" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-6 border-t border-surface-container/10">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant ml-1">Privacy</label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-surface-container-low hover:bg-primary/5 cursor-pointer transition-all border-2 border-transparent has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                    <Globe className="w-5 h-5 text-on-surface-variant" />
                    <span className="text-xs font-bold">Public</span>
                    <input type="radio" name="privacy" defaultChecked className="hidden" />
                  </label>
                  <label className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-surface-container-low hover:bg-primary/5 cursor-pointer transition-all border-2 border-transparent has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                    <Lock className="w-5 h-5 text-on-surface-variant" />
                    <span className="text-xs font-bold">Private</span>
                    <input type="radio" name="privacy" className="hidden" />
                  </label>
                </div>
              </div>
              
              <button className="w-full py-5 bg-primary text-on-primary rounded-2xl font-black text-lg shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
                Publish Post
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
