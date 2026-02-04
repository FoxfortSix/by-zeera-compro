export default function Marquee() {
  return (
    <div className="bg-brand-primary text-foreground py-3 overflow-hidden whitespace-nowrap border-y-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
      <div className="inline-flex animate-marquee">
        {Array(10)
          .fill("NEW ARRIVALS • SPRING COLLECTION • LIMITED EDITION • ")
          .map((text, i) => (
            <span key={i} className="mx-4 text-sm font-bold tracking-widest uppercase">
              {text}
            </span>
          ))}
      </div>
    </div>
  );
}
