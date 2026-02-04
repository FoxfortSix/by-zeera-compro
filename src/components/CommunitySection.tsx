"use client";

import Image from "next/image";
import Button from "./Button";
import { Mail, Star, Sparkles } from "lucide-react";

export default function CommunitySection() {
  return (
    <section className="bg-brand-cream border-b-2 border-black py-32 relative overflow-hidden">
      {/* Background Decor: Dot Grid */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Main Card */}
          <div className="bg-brand-primary border-2 border-black p-8 md:p-16 relative shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rotate-1 transition-transform hover:rotate-0 duration-300">
            
            {/* Decorative Tape/Stickers */}
            <div className="absolute -top-6 -left-6 bg-brand-accent border-2 border-black px-4 py-2 -rotate-12 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] z-20">
              <span className="font-bold font-sans uppercase tracking-widest text-sm">Join the Club</span>
            </div>
            <div className="absolute -bottom-8 -right-8 bg-brand-secondary border-2 border-black px-4 py-2 rotate-12 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] z-20 hidden md:block">
              <span className="font-bold font-sans uppercase tracking-widest text-sm">10% Off First Order</span>
            </div>

             {/* Floating Polaroids (Visual Richness) */}
            <div className="absolute -top-24 -right-12 w-48 h-64 bg-white p-3 border-2 border-black rotate-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hidden lg:block z-0 hover:z-30 hover:scale-105 transition-all">
               <div className="relative w-full h-48 bg-gray-200 border border-black mb-2 overflow-hidden">
                 <Image src="/image.png" alt="Community Mom" fill className="object-cover" />
               </div>
               <span className="font-handwriting text-center block font-bold text-xs transform -rotate-2">#ZeeraMoms</span>
            </div>

            <div className="absolute -bottom-20 -left-16 w-40 h-52 bg-white p-3 border-2 border-black -rotate-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hidden lg:block z-20 hover:z-30 hover:scale-105 transition-all">
               <div className="relative w-full h-36 bg-gray-200 border border-black mb-2 overflow-hidden">
                 <Image src="/image.png" alt="Happy Mom" fill className="object-cover" />
               </div>
               <span className="font-handwriting text-center block font-bold text-xs">Pure Joy ✨</span>
            </div>

            {/* Content */}
            <div className="text-center relative z-10">
              <div className="inline-flex items-center justify-center gap-2 mb-6 text-foreground">
                 <Star className="w-6 h-6 fill-current" />
                 <Star className="w-8 h-8 fill-current mb-2" />
                 <Star className="w-6 h-6 fill-current" />
              </div>

              <h2 className="font-display text-4xl md:text-6xl font-bold leading-tight mb-6 text-foreground drop-shadow-sm">
                Get on the <span className="italic border-b-4 border-black">List</span>.
              </h2>
              
              <p className="font-sans text-lg md:text-xl font-medium mb-10 max-w-lg mx-auto leading-relaxed">
                Be the first to browse our limited drops, get exclusive invites, and receive styling tips for the modern mom.
              </p>

              <div className="flex flex-col md:flex-row gap-4 max-w-md mx-auto">
                <div className="relative flex-grow">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input 
                    type="email" 
                    placeholder="Your email address" 
                    className="w-full pl-12 pr-4 py-4 bg-white border-2 border-black rounded-none font-sans font-bold placeholder:font-medium placeholder:text-gray-400 focus:outline-none focus:shadow-[4px_4px_0px_0px_rgb(0,0,0,1)] transition-shadow"
                  />
                </div>
                <Button variant="secondary" className="px-8 py-4 rounded-none font-bold uppercase tracking-widest shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1">
                  Sign Up
                </Button>
              </div>

               <p className="mt-6 text-xs font-bold uppercase tracking-widest opacity-60">
                 No spam, just aesthetics.
               </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
