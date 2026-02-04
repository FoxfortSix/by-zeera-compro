import Image from "next/image";
import Button from "./Button";

export default function Hero() {
  return (
    <section className="relative w-full min-h-[90vh] grid md:grid-cols-2">
      {/* Left: Image Section */}
      <div className="relative h-[60vh] md:h-full w-full bg-brand-beige">
         <Image
          src="/image.png"
          alt="Elegant Motherhood"
          fill
          className="object-cover object-center"
          priority
        />
      </div>

      {/* Right: Content Section */}
      <div className="bg-brand-background flex flex-col justify-center px-8 md:px-16 lg:px-24 py-20 border-l-[6px] border-brand-primary">
        <div className="space-y-6 animate-fade-in-up max-w-xl">
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] text-foreground drop-shadow-sm">
            Elegant Wear <br/>
            <span className="italic font-light text-brand-primary">for</span> Modern Mothers.
          </h1>

          <p className="text-lg text-foreground/80 font-sans leading-relaxed">
            Thoughtfully designed dresses that blend timeless style with
            breastfeeding-friendly functionality.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <Button variant="primary" className="rounded-full uppercase tracking-wider font-bold">
              The Collection
            </Button>
            
            <Button variant="secondary" className="uppercase tracking-wider font-bold rounded-full">
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
