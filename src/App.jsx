import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import CategoryGrid from './components/CategoryGrid';
import GalleryGrid from './components/GalleryGrid';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <CategoryGrid />
        <GalleryGrid />
      </main>
      <Footer />
      
      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center h-20 px-4 pb-safe bg-background/95 backdrop-blur-xl z-50 border-t border-outline-variant/50">
        <a href="#" className="flex flex-col items-center justify-center text-primary">
          <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>home</span>
          <span className="font-medium text-[9px] uppercase tracking-widest mt-1">Home</span>
        </a>
        <a href="#" className="flex flex-col items-center justify-center text-on-surface-variant/60 hover:text-primary transition-colors">
          <span className="material-symbols-outlined text-[24px]">gallery_thumbnail</span>
          <span className="font-medium text-[9px] uppercase tracking-widest mt-1">Current</span>
        </a>
        <a href="#" className="flex flex-col items-center justify-center text-on-surface-variant/60 hover:text-primary transition-colors">
          <span className="material-symbols-outlined text-[24px]">archive</span>
          <span className="font-medium text-[9px] uppercase tracking-widest mt-1">Archive</span>
        </a>
        <a href="#" className="flex flex-col items-center justify-center text-on-surface-variant/60 hover:text-primary transition-colors">
          <span className="material-symbols-outlined text-[24px]">info</span>
          <span className="font-medium text-[9px] uppercase tracking-widest mt-1">About</span>
        </a>
      </nav>
    </div>
  );
}

export default App;
