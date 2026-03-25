import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Upload, Bell, User, Home, Compass, MapPin, Plus, MessageSquare } from 'lucide-react';
import { cn } from '../lib/utils';
import { MOCK_USER } from '../mockData';

export function TopNav() {
  const location = useLocation();
  return (
    <header className="fixed top-0 w-full z-50 glass-nav border-b border-surface-container/10">
      <div className="flex justify-between items-center w-full px-6 py-3 max-w-[1920px] mx-auto">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-2xl font-black italic tracking-tighter text-primary font-headline text-glow">The Pulse</Link>
          <nav className="hidden md:flex items-center gap-6 font-headline text-sm font-medium">
            <Link to="/" className={cn(
              "transition-colors",
              location.pathname === "/" || location.pathname === "/explore" ? "text-primary font-bold" : "text-on-surface-variant hover:text-on-surface"
            )}>Explore</Link>
            <Link to="/following" className={cn(
              "transition-colors",
              location.pathname === "/following" ? "text-primary font-bold" : "text-on-surface-variant hover:text-on-surface"
            )}>Following</Link>
            <Link to="/nearby" className={cn(
              "transition-colors",
              location.pathname === "/nearby" ? "text-primary font-bold" : "text-on-surface-variant hover:text-on-surface"
            )}>Nearby</Link>
          </nav>
        </div>
        
        <div className="flex items-center gap-4 flex-1 max-w-2xl px-8 hidden sm:block">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search insights..." 
              className="w-full bg-surface-container-high border-none rounded-full py-2.5 pl-12 pr-4 focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-lowest transition-all text-sm"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link 
            to="/create" 
            className="primary-gradient text-on-primary px-5 py-2 rounded-full text-sm font-bold flex items-center gap-2 hover:opacity-90 transition-all active:scale-95"
          >
            <Upload className="w-4 h-4" />
            <span className="hidden lg:inline">Upload</span>
          </Link>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-surface-container rounded-full transition-all text-on-surface-variant">
              <Bell className="w-5 h-5" />
            </button>
            <Link to="/profile" className="w-10 h-10 rounded-xl bg-surface-container-lowest shadow-sm flex items-center justify-center overflow-hidden border border-surface-container">
              <img src={MOCK_USER.avatar} alt="Profile" className="w-full h-full object-cover" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

export function BottomNav() {
  const location = useLocation();
  
  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Compass, label: 'Following', path: '/following' },
    { icon: Plus, label: 'Post', path: '/create', isFab: true },
    { icon: Bell, label: 'Inbox', path: '/notifications' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 glass-nav md:hidden z-50 flex justify-around items-center py-4 px-2 border-t border-surface-container/20">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        if (item.isFab) {
          return (
            <Link 
              key={item.label}
              to={item.path}
              className="primary-gradient text-on-primary w-12 h-12 rounded-full flex items-center justify-center -translate-y-4 shadow-lg shadow-primary/30"
            >
              <item.icon className="w-6 h-6" />
            </Link>
          );
        }
        return (
          <Link 
            key={item.label}
            to={item.path}
            className={cn(
              "flex flex-col items-center gap-1 transition-colors",
              isActive ? "text-primary" : "text-on-surface-variant"
            )}
          >
            <item.icon className={cn("w-6 h-6", isActive && "fill-current")} />
            <span className="text-[10px] font-bold uppercase tracking-tighter">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
