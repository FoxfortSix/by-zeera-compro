import Link from "next/link";
import { ShoppingBag, Search, Menu } from "lucide-react";
import Button from "./Button";
import AnnouncementBar from "./AnnouncementBar";

export default function Header() {
  return (
    <>
      <div className="fixed top-0 inset-x-0 z-50">
        <header className="bg-brand-cream border-b-2 border-black relative">
          <div className="container mx-auto px-6 h-20 grid grid-cols-12 items-center">
            {/* Mobile Menu Trigger & Desktop Nav (Left) */}
            <div className="col-span-4 flex items-center justify-start">
              <Button variant="ghost" className="md:hidden p-2 -ml-2 hover:bg-black/5 rounded-full">
                <Menu className="w-6 h-6 text-foreground" />
              </Button>

              <nav className="hidden md:flex items-center gap-6">
                {["Shop", "Collections", "About", "Journal"].map((item) => (
                  <Link
                    key={item}
                    href={`/${item.toLowerCase()}`}
                    className="text-sm font-bold hover:text-brand-primary tracking-wide transition-colors font-sans uppercase"
                  >
                    {item}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Logo (Center) */}
            <div className="col-span-4 flex justify-center">
              <Link
                href="/"
                className="font-display text-3xl md:text-4xl font-black tracking-tight text-foreground"
              >
                By Zeera
              </Link>
            </div>

            {/* Actions (Right) */}
            <div className="col-span-4 flex items-center justify-end gap-3">
              <Button variant="ghost" className="p-2 hover:text-brand-primary transition-colors h-auto w-auto border-0">
                <Search className="w-5 h-5" />
              </Button>

              <Button variant="primary" className="hidden md:flex shadow-brutalist hover:shadow-none transition-all rounded-full px-6 text-xs tracking-widest uppercase font-bold">
                <ShoppingBag className="w-4 h-4 mr-2" />
                Shop Now
              </Button>
              
               <Button variant="ghost" className="md:hidden p-2">
                <ShoppingBag className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </header>
      </div>
      {/* Spacer to prevent content from hiding behind fixed header */}
      <div className="h-[calc(80px+36px)]"></div>
    </>
  );
}
