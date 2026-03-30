import React from 'react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full py-20 px-6 bg-background border-t border-outline-variant/50">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <div className="flex flex-col items-center text-center gap-8 mb-16">
          <h2 className="text-primary font-bold text-2xl tracking-tight font-headline uppercase">LATREE:ER</h2>
          <nav className="flex flex-wrap justify-center gap-x-10 gap-y-4">
            <a href="#" className="text-[12px] font-medium uppercase tracking-[0.2em] text-on-surface-variant hover:text-primary transition-colors">온라인 전시관 소개</a>
            <a href="#" className="text-[12px] font-medium uppercase tracking-[0.2em] text-on-surface-variant hover:text-primary transition-colors">지난 전시</a>
            <a href="#" className="text-[12px] font-medium uppercase tracking-[0.2em] text-on-surface-variant hover:text-primary transition-colors">문의하기</a>
          </nav>
        </div>

        <div className="flex flex-col items-center gap-6">
          <div className="flex gap-4">
            <a href="https://www.instagram.com/latree_er" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center border border-outline-variant hover:border-primary transition-colors text-on-surface-variant hover:text-primary">
              <span className="material-symbols-outlined text-xl">share</span>
            </a>
            <button 
              onClick={scrollToTop}
              className="w-10 h-10 flex items-center justify-center border border-outline-variant hover:border-primary transition-colors text-on-surface-variant hover:text-primary"
            >
              <span className="material-symbols-outlined text-xl">arrow_upward</span>
            </button>
          </div>
          <p className="text-[10px] font-medium tracking-[0.1em] text-on-surface-variant/60 uppercase">
            © 2024 LATREE:ER ART STUDIO. ALL RIGHTS RESERVED.
          </p>
        </div>
        
        {/* Safe area padding for mobile in-app browsers */}
        <div className="h-12 md:hidden"></div>
      </div>
    </footer>
  );
};

export default Footer;
