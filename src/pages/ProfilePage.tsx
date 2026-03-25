import React from 'react';
import { Settings, CheckCircle, Grid, Bookmark, Heart } from 'lucide-react';
import { MOCK_USER, MOCK_POSTS } from '../mockData';
import { PostCard } from '../components/PostCard';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

export function ProfilePage() {
  const [activeTab, setActiveTab] = React.useState('posts');

  const tabs = [
    { id: 'posts', label: 'My Posts', icon: Grid },
    { id: 'collections', label: 'Collections', icon: Bookmark },
    { id: 'liked', label: 'Liked', icon: Heart },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="max-w-[1440px] mx-auto"
    >
      <section className="mb-12">
        <div className="flex flex-col md:flex-row items-start gap-8 md:gap-12">
          <div className="relative group">
            <div className="w-32 h-32 md:w-44 md:h-44 rounded-full overflow-hidden border-4 border-white shadow-xl relative z-10">
              <img src={MOCK_USER.avatar} alt="Profile" className="w-full h-full object-cover" />
            </div>
            {MOCK_USER.verified && (
              <div className="absolute -bottom-2 -right-2 bg-primary text-on-primary p-2 rounded-full border-4 border-surface z-20 shadow-md">
                <CheckCircle className="w-4 h-4" />
              </div>
            )}
          </div>

          <div className="flex-1 pt-2">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <h1 className="text-3xl md:text-4xl font-headline font-extrabold tracking-tight mb-1">{MOCK_USER.name}</h1>
                <p className="text-on-surface-variant font-medium">@{MOCK_USER.handle}</p>
              </div>
              <div className="flex gap-3">
                <button className="bg-surface-container-high hover:bg-surface-container-highest px-6 py-2.5 rounded-full font-bold text-sm transition-all">
                  Edit Profile
                </button>
                <button className="bg-surface-container-high hover:bg-surface-container-highest p-2.5 rounded-full transition-all">
                  <Settings className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex gap-8 mb-6 overflow-x-auto pb-2 no-scrollbar">
              {[
                { label: 'Followers', value: MOCK_USER.followers },
                { label: 'Following', value: MOCK_USER.following },
                { label: 'Likes', value: MOCK_USER.likes },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-xl font-bold font-headline">{stat.value}</span>
                  <span className="text-xs text-on-surface-variant font-bold uppercase tracking-widest">{stat.label}</span>
                </div>
              ))}
            </div>

            <p className="text-on-surface-variant max-w-xl leading-relaxed text-sm md:text-base">
              {MOCK_USER.bio}
            </p>
          </div>
        </div>
      </section>

      <nav className="sticky top-[65px] z-30 bg-surface/90 backdrop-blur-md mb-8 py-4 border-b border-surface-container">
        <div className="flex justify-center md:justify-start gap-8 font-headline text-sm font-bold">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "pb-1 flex items-center gap-2 transition-colors",
                activeTab === tab.id 
                  ? "text-primary border-b-2 border-primary" 
                  : "text-on-surface-variant hover:text-on-surface"
              )}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6">
        {MOCK_POSTS.filter(p => p.author.id === MOCK_USER.id).map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </motion.div>
  );
}
