"use client";

import Link from "next/link";
import Image from "next/image";
import Button from "./Button";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Expanded to 5 items for the new layout
const collections = [
  {
    title: "The Nursing Dress",
    image: "/image.png",
    link: "/shop/dresses",
    accent: "shadow-[8px_8px_0px_0px_var(--color-brand-pink)]",
    color: "bg-brand-pink",
  },
  {
    title: "Everyday Blouses",
    image: "/image.png",
    link: "/shop/blouses",
    accent: "shadow-[8px_8px_0px_0px_var(--color-brand-olive)]", 
    color: "bg-brand-olive",
  },
  {
    title: "Comfort Skirts",
    image: "/image.png",
    link: "/shop/skirts",
    accent: "shadow-[8px_8px_0px_0px_var(--color-brand-beige)]",
    color: "bg-brand-beige",
  },
  {
    title: "Spring Tunics",
    image: "/image.png",
    link: "/shop/tunics",
    accent: "shadow-[8px_8px_0px_0px_var(--color-brand-pink)]",
    color: "bg-brand-pink", 
  },
  {
    title: "Wide Leg Pants",
    image: "/image.png",
    link: "/shop/pants",
    accent: "shadow-[8px_8px_0px_0px_var(--color-brand-olive)]",
    color: "bg-brand-olive",
  },
];

export default function FeaturedCollections() {
  const [activeIndex, setActiveIndex] = useState(2); // Start at center item (index 2 of 5)

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % collections.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + collections.length) % collections.length);
  };

  return (
    <section className="py-24 bg-brand-primary/10 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div className="relative">
            <h2 className="font-display text-5xl md:text-6xl font-bold leading-tight z-10 relative">
              Curated <br/> 
              <span className="italic text-brand-pink relative">
                Collections
                <svg className="absolute -bottom-2 left-0 w-full h-3 text-brand-olive/20" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                </svg>
              </span>
            </h2>
          </div>
          
           <Button variant="ghost" className="hidden md:flex uppercase tracking-widest border-b border-black rounded-none px-0 hover:bg-transparent hover:text-brand-pink hover:border-brand-pink">
            View All Categories
          </Button>
        </div>

        {/* Carousel Container */}
        <div className="relative min-h-[600px] flex items-center justify-center perspective-1000">
            {/* Absolute Arrows - Centered Vertically relative to container, outside cards if possible or at edges */}
            <div className="absolute inset-0 flex items-center justify-between z-40 pointer-events-none px-4 md:px-12">
               <Button onClick={prevSlide} variant="ghost" className="pointer-events-auto p-4 bg-brand-cream border-2 border-black rounded-full hover:bg-brand-pink hover:text-white transition-colors shadow-[4px_4px_0px_0px_black] active:translate-x-1 active:translate-y-1 active:shadow-none">
                 <ChevronLeft className="w-8 h-8" />
               </Button>
               <Button onClick={nextSlide} variant="ghost" className="pointer-events-auto p-4 bg-brand-cream border-2 border-black rounded-full hover:bg-brand-pink hover:text-white transition-colors shadow-[4px_4px_0px_0px_black] active:translate-x-1 active:translate-y-1 active:shadow-none">
                 <ChevronRight className="w-8 h-8" />
               </Button>
            </div>

            {collections.map((collection, index) => {
              // Calculate circular offset
              let offset = (index - activeIndex);
              // Normalize offset for circular wrapping (assuming 5 items)
              if (offset < -2) offset += collections.length;
              if (offset > 2) offset -= collections.length;

              const isActive = offset === 0;
              const isPrev = offset === -1;
              const isNext = offset === 1;
              const isFarPrev = offset === -2;
              const isFarNext = offset === 2;

              // Determine visual properties
              let translateX = "0%";
              let scale = "scale-90";
              let zIndex = "z-0";
              let opacity = "opacity-50";
              
              if (isActive) {
                scale = "scale-110";
                zIndex = "z-30";
                opacity = "opacity-100";
              } else if (isPrev) {
                 translateX = "-60%";
                 scale = "scale-90";
                 zIndex = "z-20";
                 opacity = "opacity-80";
              } else if (isNext) {
                 translateX = "60%";
                 scale = "scale-90";
                 zIndex = "z-20";
                 opacity = "opacity-80";
              } else if (isFarPrev) {
                 translateX = "-100%";
                 scale = "scale-75";
                 zIndex = "z-10";
                 opacity = "opacity-40";
              } else if (isFarNext) {
                 translateX = "100%";
                 scale = "scale-75";
                 zIndex = "z-10";
                 opacity = "opacity-40";
              }
              
              const transformStyle = isActive ? {} : { transform: `translateX(${translateX})` };

              return (
                 <div 
                  key={collection.title}
                  className={`absolute w-full max-w-sm transition-all duration-500 ease-out cursor-pointer ${scale} ${zIndex} ${opacity}`}
                  style={transformStyle}
                  onClick={() => setActiveIndex(index)}
                 >
                    <Link href={collection.link} className="group block relative aspect-[3/4]">
                      {/* Press Effect - Hard Black Shadow (Brutalist) */}
                      <div className={`absolute inset-0 border-2 border-black translate-x-3 translate-y-3 transition-transform duration-200 ${isActive ? 'group-hover:translate-x-0 group-hover:translate-y-0' : ''} bg-black`}></div>
                      
                      <div className={`relative h-full w-full border-2 border-black bg-white overflow-hidden transition-transform duration-200 ${isActive ? 'group-hover:translate-x-3 group-hover:translate-y-3' : ''}`}>
                         <Image
                          src={collection.image}
                          alt={collection.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute bottom-6 left-6 right-6 bg-white border-2 border-black p-4 text-center transform transition-transform duration-300 group-hover:-translate-y-1 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                          <h3 className="font-display text-xl md:text-2xl font-bold line-clamp-1">{collection.title}</h3>
                          {isActive && <span className="text-xs uppercase tracking-widest text-brand-secondary mt-2 block">Shop Now</span>}
                        </div>
                      </div>
                    </Link>
                 </div>
              );
            })}
        </div>

        <div className="mt-8 text-center md:hidden">
           <Button variant="ghost" className="uppercase tracking-widest border-b border-black rounded-none px-0">
            View All Categories
          </Button>
        </div>
      </div>
    </section>
  );
}
