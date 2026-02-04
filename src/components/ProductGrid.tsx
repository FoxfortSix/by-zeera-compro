"use client";

import Image from "next/image";
import Button from "./Button";
import { Heart } from "lucide-react";

const products = [
  { id: 1, name: "The Sunday Dress", price: "Rp 459.000", image: "/image.png", tag: "Best Seller" },
  { id: 2, name: "Nursing Blouse", price: "Rp 329.000", image: "/image.png", tag: "New" },
  { id: 3, name: "Wide Leg Trousers", price: "Rp 389.000", image: "/image.png", tag: null },
  { id: 4, name: "Floral Midi Skirt", price: "Rp 349.000", image: "/image.png", tag: "Limited" },
];

export default function ProductGrid() {
  return (
    <section className="py-24 bg-brand-secondary border-b-2 border-black">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
           <h2 className="font-display text-5xl md:text-6xl font-bold text-foreground drop-shadow-sm leading-none">
            Latest <br/>
            <span className="italic text-white text-stroke-black">
              Drops
            </span>
            {/* Sticker Decoration */}
             <span className="inline-block align-top ml-4 transform -rotate-12 bg-brand-accent border-2 border-black text-xs font-sans font-bold uppercase tracking-widest px-3 py-1 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
               Fresh
             </span>
          </h2>
          
           <Button variant="ghost" className="uppercase tracking-widest border-b border-black rounded-none px-0 hover:bg-transparent hover:text-white transition-colors">
            View All Products
          </Button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group relative">
               {/* Brutalist Shadow Background */}
               <div className="absolute inset-0 bg-black translate-x-3 translate-y-3 transition-transform duration-300 group-hover:translate-x-4 group-hover:translate-y-4"></div>
               
               {/* Card Content */}
               <div className="relative bg-white border-2 border-black h-full flex flex-col transition-transform duration-300 group-hover:-translate-y-1 group-hover:-translate-x-1">
                 
                 {/* Image Container */}
                 <div className="relative aspect-[4/5] overflow-hidden border-b-2 border-black bg-brand-cream">
                    {product.tag && (
                      <div className="absolute top-3 left-3 z-10 bg-brand-primary border-2 border-black px-3 py-1 text-xs font-bold uppercase tracking-wider shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                        {product.tag}
                      </div>
                    )}
                    <button className="absolute top-3 right-3 z-10 bg-white border-2 border-black p-2 rounded-full hover:bg-brand-accent transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-0.5 active:translate-x-0.5 active:shadow-none">
                      <Heart className="w-4 h-4" />
                    </button>
                    
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                 </div>

                 {/* Product Info */}
                 <div className="p-4 flex flex-col flex-grow justify-between">
                   <div>
                     <h3 className="font-display text-lg font-bold mb-1">{product.name}</h3>
                     <p className="font-sans text-sm font-medium text-gray-600">{product.price}</p>
                   </div>
                   
                   <Button variant="primary" size="sm" className="w-full mt-4 rounded-full text-xs font-bold uppercase tracking-widest shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none">
                     Add to Cart
                   </Button>
                 </div>
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
