import { useEffect, useRef, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

const faqs = [
  {
    question: "Quanto costa?",
    answer: "Rework semplice €50-150. Pezzi complessi €200+. Parliamo prima, niente sorprese.",
    cta: "Chiedimi il Prezzo",
    ctaLink: "https://wa.me/393465296610?text=Ciao!%20Vorrei%20sapere%20il%20prezzo%20per%20un%20rework.",
  },
  {
    question: "Quanto tempo ci vuole?",
    answer: "1-2 settimane per rework semplici, fino a 1 mese per pezzi complessi.",
    cta: "Urgenza? Contattami",
    ctaLink: "https://wa.me/393465296610?text=Ciao!%20Ho%20un%20rework%20urgente.",
  },
  {
    question: "Non so cosa chiedere?",
    answer: "Vieni in store o manda foto capo + tuo stile. Propongo io.",
    cta: "Prenota Consulenza",
    ctaLink: "https://wa.me/393465296610?text=Ciao!%20Vorrei%20prenotare%20una%20consulenza.",
  },
  {
    question: "È veramente unico?",
    answer: "Sì. Ogni pezzo è fatto a mano, per TE. Non esiste un altro identico.",
  },
  {
    question: "Spedite fuori Conversano?",
    answer: "Sì, spediamo in tutta Italia con tracciamento.",
  },
  {
    question: "Come contatto?",
    answer: "WhatsApp: +39 346 529 6610 | In store: Via Fratelli Melillo 1C, Conversano.",
  },
];

const FAQSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="faq" 
      className="py-12 md:py-20 lg:py-28 px-4 md:px-10 bg-[#1a1a1a] relative overflow-hidden"
    >
      {/* Magenta accent line on left - hidden on mobile */}
      <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-[#ff00aa]/30 hidden md:block" />

      <div className="max-w-3xl mx-auto relative z-10">
        {/* Section header */}
        <div className={`text-center mb-8 md:mb-14 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          <h2 
            className="font-display font-bold text-2xl md:text-4xl lg:text-5xl text-foreground mb-3 md:mb-4"
            style={{ textShadow: "2px 4px 20px rgba(0,0,0,0.5)" }}
          >
            DOMANDE <span 
              style={{ 
                color: "#00d4ff",
                textShadow: "0 0 20px hsl(191 100% 50% / 0.6), 0 0 40px hsl(191 100% 50% / 0.3)"
              }}
            >FREQUENTI</span>
          </h2>
          <p className="text-muted-foreground text-sm md:text-lg">
            Tutto quello che devi sapere
          </p>
        </div>

        {/* FAQ Accordion */}
        <Accordion type="single" collapsible className="space-y-3 md:space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className={`border-2 border-[#0f2f2f] bg-[#1a1a1a]/90 data-[state=open]:border-primary transition-all duration-300 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ 
                transitionDelay: `${0.08 * (index + 1)}s`,
                boxShadow: "0 4px 20px rgba(0,0,0,0.3)"
              }}
            >
              <AccordionTrigger 
                className="px-4 md:px-6 py-4 md:py-5 font-display font-bold text-left text-sm md:text-base text-foreground hover:text-primary hover:no-underline [&>svg]:text-primary [&>svg]:w-5 [&>svg]:h-5 md:[&>svg]:w-6 md:[&>svg]:h-6 [&[data-state=open]]:text-primary"
              >
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="px-4 md:px-6 pb-4 md:pb-6">
                <p className="text-muted-foreground leading-relaxed mb-3 md:mb-4 text-sm md:text-base">
                  {faq.answer}
                </p>
                {faq.cta && faq.ctaLink && (
                  <Button 
                    variant="neonOutline" 
                    size="sm"
                    className="text-xs md:text-sm"
                    onClick={() => window.open(faq.ctaLink, "_blank")}
                  >
                    {faq.cta}
                  </Button>
                )}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQSection;
