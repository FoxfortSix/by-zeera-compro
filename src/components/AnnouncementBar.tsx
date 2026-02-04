import Link from "next/link";

export default function AnnouncementBar() {
  return (
    <div className="bg-brand-secondary text-foreground text-center text-xs font-bold py-2 uppercase tracking-widest border-b-2 border-black">
      <span className="flex items-center justify-center gap-2">
        <span>✨</span>
        <p>Booking now for April 2026</p>
        <span>✨</span>
      </span>
    </div>
  );
}
