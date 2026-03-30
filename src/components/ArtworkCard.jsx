import React from 'react';

const ArtworkCard = ({ artwork }) => {
  return (
    <div className="group cursor-pointer">
      <div className="relative bg-white overflow-hidden shadow-sm transition-all duration-700">
        {/* Image Container */}
        <div className="relative overflow-hidden aspect-[4/5] bg-surface-container">
          <img 
            src={artwork.imageUrl} 
            alt={artwork.title}
            className="w-full h-full object-cover grayscale-[10%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 ease-out"
          />
          
          {/* Slide-up Overlay for Artist Note */}
          <div className="absolute inset-0 bg-primary/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
            <div className="bg-white/95 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out shadow-xl">
              <span className="text-secondary font-bold text-[10px] uppercase tracking-[0.3em] block mb-3">
                Artist Note
              </span>
              <p className="text-on-surface font-medium text-sm leading-relaxed break-keep">
                "{artwork.artistNote}"
              </p>
              <div className="h-[1px] w-8 bg-accent mt-4"></div>
            </div>
          </div>
        </div>

        {/* Content Below Image */}
        <div className="py-6 px-2">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-on-surface-variant uppercase tracking-[0.2em] font-medium">
              {artwork.artist} (만 {artwork.age}세)
            </span>
            <h4 className="font-headline text-lg font-bold text-on-surface tracking-tight">
              {artwork.title}
            </h4>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtworkCard;
