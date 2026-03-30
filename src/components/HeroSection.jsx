import React from 'react';

const HeroSection = () => {
  return (
    <section className="px-6 py-16 md:py-32 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row-reverse items-center gap-12 md:gap-24">
        <div className="w-full md:w-1/2 relative">
          <div className="relative z-10 bg-white p-3 shadow-sm">
            <img 
              src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=1200" 
              alt="Featured Exhibition" 
              className="w-full aspect-[3/4] md:aspect-square object-cover grayscale-[10%]"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-surface-container -z-0"></div>
        </div>
        
        <div className="w-full md:w-1/2 flex flex-col gap-8 relative z-20">
          <div className="inline-flex items-center gap-3">
            <div className="h-[1px] w-8 bg-secondary"></div>
            <span className="text-secondary text-[11px] font-bold uppercase tracking-[0.3em]">
              Current Exhibition
            </span>
          </div>
          
          <h2 className="font-headline text-4xl sm:text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight text-on-surface uppercase">
            Little Artists<br/>
            <span className="text-accent italic font-serif normal-case tracking-normal">Big</span> Imagination
          </h2>
          
          <p className="text-on-surface-variant font-medium leading-relaxed max-w-md text-base md:text-lg break-keep">
            행복한 상상과 자기만의 이야기가 담긴 라트리에 아이들의 작품을 소개합니다.
          </p>
          
          <div className="pt-4">
            <button className="border border-primary text-primary px-10 py-4 font-medium uppercase tracking-[0.2em] text-sm hover:bg-primary hover:text-white transition-all duration-500 active:scale-95">
              전시 보러가기
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
