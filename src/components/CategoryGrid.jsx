import React from 'react';

const categories = [
  {
    title: "유치부",
    enTitle: "Kindergarten",
    image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&q=80&w=800",
    link: "#"
  },
  {
    title: "초등부",
    enTitle: "Elementary",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=800",
    link: "#"
  },
  {
    title: "성인부",
    enTitle: "Adult Art",
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=800",
    link: "#"
  }
];

const CategoryGrid = () => {
  return (
    <section className="px-6 py-12 md:py-24 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
        {categories.map((cat, index) => (
          <a 
            key={index}
            href={cat.link}
            className="group relative aspect-[4/3] md:aspect-[3/4] flex flex-col justify-end p-8 overflow-hidden bg-surface-container"
          >
            <img 
              src={cat.image} 
              className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-1000 grayscale-[30%]" 
              alt={cat.title}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent opacity-60"></div>
            
            <div className="relative z-10">
              <span className="text-[10px] text-white/80 uppercase tracking-[0.3em] block mb-2 font-medium">
                {cat.enTitle}
              </span>
              <h3 className="font-headline text-2xl font-bold text-white tracking-tight">
                {cat.title}
              </h3>
            </div>
            
            <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <span className="material-symbols-outlined text-white text-3xl">add</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default CategoryGrid;
