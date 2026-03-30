import React, { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="w-full top-0 sticky z-50 bg-background/80 backdrop-blur-md flex justify-between items-center px-6 py-5 border-b border-outline-variant/50">
      <div className="flex items-center gap-2">
        <h1 className="font-headline font-bold tracking-tight text-xl text-primary">LATREE:ER</h1>
      </div>
      
      <nav className="hidden md:flex gap-10 items-center">
        <a href="#" className="font-medium text-[13px] uppercase tracking-[0.2em] text-primary">Home</a>
        <a href="#" className="font-medium text-[13px] uppercase tracking-[0.2em] text-on-surface-variant hover:text-primary transition-colors">Current</a>
        <a href="#" className="font-medium text-[13px] uppercase tracking-[0.2em] text-on-surface-variant hover:text-primary transition-colors">Archive</a>
        <a href="#" className="font-medium text-[13px] uppercase tracking-[0.2em] text-on-surface-variant hover:text-primary transition-colors">About</a>
      </nav>

      <button 
        className="md:hidden text-on-surface p-1"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        <span className="material-symbols-outlined text-2xl">{isMenuOpen ? 'close' : 'menu'}</span>
      </button>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-background border-b border-outline-variant p-8 flex flex-col gap-6 md:hidden shadow-sm animate-in fade-in slide-in-from-top-4 duration-300">
          <a href="#" className="font-medium text-sm uppercase tracking-[0.2em] text-primary" onClick={() => setIsMenuOpen(false)}>Home</a>
          <a href="#" className="font-medium text-sm uppercase tracking-[0.2em] text-on-surface-variant" onClick={() => setIsMenuOpen(false)}>Current</a>
          <a href="#" className="font-medium text-sm uppercase tracking-[0.2em] text-on-surface-variant" onClick={() => setIsMenuOpen(false)}>Archive</a>
          <a href="#" className="font-medium text-sm uppercase tracking-[0.2em] text-on-surface-variant" onClick={() => setIsMenuOpen(false)}>About</a>
        </div>
      )}
    </header>
  );
};

export default Header;
