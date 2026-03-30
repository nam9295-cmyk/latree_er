import React from 'react';
import ArtworkCard from './ArtworkCard';
import { artworks } from '../data/artworks';

const GalleryGrid = () => {
  return (
    <section className="px-6 py-20 bg-surface">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-20">
          <span className="text-secondary font-bold uppercase tracking-[0.4em] text-[11px] mb-4">Curated Works</span>
          <h2 className="font-headline text-4xl md:text-5xl font-bold uppercase tracking-tight text-on-surface">
            Current Exhibition
          </h2>
          <div className="h-[1px] w-12 bg-accent mt-8"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {artworks.map((artwork) => (
            <ArtworkCard key={artwork.id} artwork={artwork} />
          ))}
        </div>

        <div className="flex justify-center mt-24">
          <button className="text-on-surface-variant font-medium uppercase tracking-[0.3em] text-[12px] hover:text-primary transition-colors flex items-center gap-3 group">
            Load More
            <span className="h-[1px] w-8 bg-on-surface-variant group-hover:w-12 group-hover:bg-primary transition-all"></span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default GalleryGrid;
