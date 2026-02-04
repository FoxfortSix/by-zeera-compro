import Image from "next/image";
import Button from "./Button";

export default function VisualTextSection() {
  return (
    <section className="bg-brand-accent border-y-2 border-black grid md:grid-cols-2">
      {/* Left: Text Content */}
      <div className="p-12 md:p-24 flex flex-col justify-center border-b-2 md:border-b-0 md:border-r-2 border-black relative overflow-hidden">
        {/* Decorative 'Sticker' */}
        <div className="absolute top-6 right-6 rotate-12 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] z-10 hidden md:block">
           <span className="font-display font-bold text-xl">Est. 2024</span>
        </div>

        <h2 className="font-display text-5xl md:text-7xl font-bold leading-[0.9] mb-8 text-foreground drop-shadow-sm">
          More than <br/>
          <span className="italic text-brand-primary">just</span> clothes.
        </h2>

        <p className="text-lg font-sans mb-8 leading-relaxed text-foreground max-w-md font-medium">
          We believe motherhood shouldn't mean sacrificing your personal style. 
          Our collections are designed to make you feel like *you* again—confident, 
          chic, and ready for anything (even the messy parts).
        </p>

        <div className="flex gap-4">
          <Button variant="primary" className="rounded-full px-8 py-3 text-sm font-bold uppercase tracking-widest">
            Read Our Story
          </Button>
        </div>
      </div>

      {/* Right: Visual */}
      <div className="relative min-h-[500px] bg-brand-cream">
        <Image
          src="/image.png"
          alt="Motherhood Lifestyle"
          fill
          className="object-cover"
        />
        {/* Brutalist Overlay/Frame */}
        <div className="absolute inset-0 border-[16px] border-brand-secondary/20 pointer-events-none"></div>
        
        {/* Floating Tag */}
         <div className="absolute bottom-12 left-12 bg-white border-2 border-black px-6 py-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] -rotate-3 hover:rotate-0 transition-transform cursor-default">
           <span className="font-bold font-sans uppercase tracking-widest text-sm">#ByZeeraMoms</span>
        </div>
      </div>
    </section>
  );
}
