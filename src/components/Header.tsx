import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import logoHz from "@/assets/logo-hz.jpg";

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
      className={`fixed top-0 left-0 right-0 z-[1000] h-[60px] md:h-[70px] flex items-center justify-between px-4 md:px-10 transition-all duration-500 ${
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
        className="group flex items-center justify-center w-[40px] h-[40px] md:w-[48px] md:h-[48px] rounded-full overflow-hidden border-2 border-primary transition-all duration-300 hover:shadow-[0_0_20px_hsl(60,100%,50%,0.5)]"
        style={{ boxShadow: "0 0 12px hsl(60 100% 50% / 0.3)" }}
      >
        <img 
          src={logoHz} 
          alt="Hipster Zone Logo" 
          className="w-full h-full object-cover"
        />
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
        className="gap-1.5 text-[10px] md:text-sm px-3 md:px-5 h-8 md:h-9"
        onClick={() => window.open("https://wa.me/393465296610", "_blank")}
      >
        <MessageCircle className="w-3.5 h-3.5 md:w-4 md:h-4" />
        <span className="hidden xs:inline">WHATSAPP</span>
      </Button>
    </header>
  );
};

export default Header;
