import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    section?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[1000] h-[70px] flex items-center justify-between px-6 md:px-10 transition-all duration-500 ${
        isScrolled
          ? "bg-[#1a1a1a] shadow-[0_4px_30px_rgba(0,0,0,0.8)]"
          : "bg-[#1a1a1a]/80"
      }`}
      style={{
        borderBottom: "2px solid hsl(191 100% 50%)",
        boxShadow: isScrolled 
          ? "0 4px 30px rgba(0,0,0,0.8), 0 2px 20px hsl(191 100% 50% / 0.2)" 
          : "0 2px 15px hsl(191 100% 50% / 0.15)"
      }}
    >
      {/* Logo - Left */}
      <button
        onClick={() => scrollToSection("hero")}
        className="group flex items-center justify-center w-[44px] h-[44px] border-2 border-primary bg-[#1a1a1a] transition-all duration-300 hover:shadow-[0_0_20px_hsl(191,100%,50%,0.5)]"
      >
        <span className="text-primary font-display font-black text-lg group-hover:animate-neon-pulse">
          HZ
        </span>
      </button>

      {/* Nav Links - Center (hidden on mobile) */}
      <nav className="hidden md:flex items-center gap-8">
        <button
          onClick={() => scrollToSection("services")}
          className="text-foreground hover:text-primary font-display text-sm font-semibold tracking-wider transition-colors duration-300"
        >
          SERVIZI
        </button>
        <button
          onClick={() => scrollToSection("gallery")}
          className="text-foreground hover:text-primary font-display text-sm font-semibold tracking-wider transition-colors duration-300"
        >
          GALLERIA
        </button>
        <button
          onClick={() => scrollToSection("faq")}
          className="text-foreground hover:text-primary font-display text-sm font-semibold tracking-wider transition-colors duration-300"
        >
          FAQ
        </button>
      </nav>

      {/* WhatsApp CTA - Right */}
      <Button
        variant="neonYellow"
        size="sm"
        className="gap-2 text-xs md:text-sm"
        onClick={() => window.open("https://wa.me/393465296610", "_blank")}
      >
        <MessageCircle className="w-4 h-4" />
        <span className="hidden sm:inline">WHATSAPP</span>
      </Button>
    </header>
  );
};

export default Header;
