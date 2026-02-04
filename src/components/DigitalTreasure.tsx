"use client";

import Image from "next/image";
import Button from "./Button";
import { Download, Minus, Square, X, Monitor } from "lucide-react";

export default function DigitalTreasure() {
  return (
    <section className="bg-brand-primary border-b-2 border-black py-24 relative overflow-hidden">
        
       {/* Retro Grid Background */}
       <div className="absolute inset-0 opacity-10" 
            style={{ 
                backgroundImage: 'linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)', 
                backgroundSize: '40px 40px' 
            }}>
       </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center mb-12">
           <div className="bg-black text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4 animate-bounce">
             Free Download
           </div>
           <h2 className="font-display text-4xl md:text-6xl font-bold text-center leading-tight">
             Digital Treasure<span className="text-xl align-top">™</span> of the Month!
           </h2>
        </div>

        {/* Retro Window Card */}
        <div className="max-w-4xl mx-auto bg-brand-cream border-2 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] flex flex-col md:flex-row overflow-hidden">
            
            {/* Window Header (Mobile only or Full width?) -> Let's do a title bar look */}
            <div className="w-full bg-brand-secondary border-b-2 border-black p-3 flex justify-between items-center md:hidden">
                 <div className="flex items-center gap-2">
                    <Monitor className="w-4 h-4" />
                    <span className="font-bold text-xs uppercase tracking-widest">Guide.pdf</span>
                 </div>
                 <div className="flex gap-2">
                    <div className="w-3 h-3 bg-white border border-black"></div>
                    <div className="w-3 h-3 bg-white border border-black"></div>
                 </div>
            </div>

            {/* Left: Image / Visual */}
            <div className="w-full md:w-1/2 border-b-2 md:border-b-0 md:border-r-2 border-black bg-brand-accent relative p-8 flex items-center justify-center">
                 {/* Decorative 'Window' UI */}
                 <div className="w-full aspect-[3/4] bg-white border-2 border-black p-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] relative">
                    <div className="bg-brand-primary w-full h-8 border-b-2 border-black flex items-center px-2 justify-between">
                         <span className="text-[10px] font-bold uppercase">Preview</span>
                         <div className="flex gap-1">
                             <Minus className="w-3 h-3" />
                             <Square className="w-3 h-3" />
                             <X className="w-3 h-3" />
                         </div>
                    </div>
                    <div className="relative w-full h-[calc(100%-2rem)] bg-gray-100">
                         <Image src="/image.png" alt="E-Book Cover" fill className="object-cover" />
                    </div>
                 </div>
            </div>

            {/* Right: Content */}
            <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-white">
               <h3 className="font-display text-3xl font-bold mb-4">
                 The Nursing Style Guide (Spring '26)
               </h3>
               <p className="font-sans text-black/80 mb-8 leading-relaxed">
                 Struggling to dress your bump or nursing body? We've curated 
                 50+ looks using items you actually have.
               </p>
               
               <div className="space-y-4">
                 <div className="flex items-center gap-3 font-bold text-sm">
                    <div className="w-6 h-6 bg-brand-secondary border-2 border-black flex items-center justify-center">
                        ✓
                    </div>
                    <span>50+ Mix & Match Looks</span>
                 </div>
                 <div className="flex items-center gap-3 font-bold text-sm">
                    <div className="w-6 h-6 bg-brand-secondary border-2 border-black flex items-center justify-center">
                        ✓
                    </div>
                    <span>Nursing-Friendly HACKS</span>
                 </div>
                 <div className="flex items-center gap-3 font-bold text-sm">
                    <div className="w-6 h-6 bg-brand-secondary border-2 border-black flex items-center justify-center">
                        ✓
                    </div>
                    <span>Printable Checklist</span>
                 </div>
               </div>

               <div className="mt-8 pt-8 border-t-2 border-black border-dashed">
                 <Button variant="primary" className="w-full justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none">
                   <Download className="w-4 h-4 mr-2" />
                   Download for Free
                 </Button>
                 <p className="text-center text-xs font-bold mt-3 opacity-50 uppercase tracking-widest">Limited Time Only</p>
               </div>
            </div>

        </div>
      </div>
    </section>
  );
}
