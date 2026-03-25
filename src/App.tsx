/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { TopNav, BottomNav } from './components/Navigation';
import { AIIntelligenceSidebar } from './components/AIIntelligenceSidebar';
import { ExplorePage } from './pages/ExplorePage';
import { FollowingPage } from './pages/FollowingPage';
import { ProfilePage } from './pages/ProfilePage';
import { CreatePostPage } from './pages/CreatePostPage';
import { PostDetailPage } from './pages/PostDetailPage';
import { NearbyPage } from './pages/NearbyPage';
import { AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<ExplorePage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/following" element={<FollowingPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/create" element={<CreatePostPage />} />
        <Route path="/post/:id" element={<PostDetailPage />} />
        <Route path="/nearby" element={<NearbyPage />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  const location = useLocation();
  const isCreatePage = location.pathname === '/create';
  const hideSidebar = isCreatePage;

  return (
    <div className="min-h-screen flex flex-col">
      <TopNav />
      
      <div className="flex-1 flex pt-24 pb-20 md:pb-0">
        <main className={cn(
          "flex-1 px-4 md:px-8 max-w-[1920px] mx-auto transition-all duration-500",
          !hideSidebar && "xl:pr-96"
        )}>
          <AnimatedRoutes />
        </main>
        
        {!hideSidebar && <AIIntelligenceSidebar />}
      </div>

      <BottomNav />
    </div>
  );
}

export default function AppWrapper() {
  return (
    <Router>
      <App />
    </Router>
  );
}
