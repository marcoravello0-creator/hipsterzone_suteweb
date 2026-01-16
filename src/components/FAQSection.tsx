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
    answer: "Rework semplice €50-150. Pezzi complessi €200+. Parliamo prima, niente sorprese. Ogni progetto è diverso.",
    cta: "Chiedimi il Prezzo",
    ctaLink: "https://wa.me/393465296610?text=Ciao!%20Vorrei%20sapere%20il%20prezzo%20per%20un%20rework.",
  },
  {
    question: "Quanto tempo ci vuole?",
    answer: "1-2 settimane per rework semplici, fino a 1 mese per pezzi complessi. Se hai urgenza, parliamo e troviamo una soluzione.",
    cta: "Urgenza? Contattami",
    ctaLink: "https://wa.me/393465296610?text=Ciao!%20Ho%20un%20rework%20urgente.",
  },
  {
    question: "Non so cosa chiedere?",
    answer: "Vieni in store e guardiamo insieme il tuo capo e il tuo stile. O manda una foto del capo + una del tuo stile aesthetic, io propongo.",
    cta: "Prenota Consulenza Gratuita",
    ctaLink: "https://wa.me/393465296610?text=Ciao!%20Vorrei%20prenotare%20una%20consulenza%20gratuita.",
  },
  {
    question: "È veramente unico?",
    answer: "Sì. Ogni pezzo è fatto a mano, per TE. Non esiste un altro identico. Quando va via, non torna. È una dichiarazione, non un prodotto.",
  },
  {
    question: "Spedite fuori Conversano?",
    answer: "Sì, spediamo in tutta Italia con tracciamento. Anche EU con discussione preventiva.",
  },
  {
    question: "Come contatto?",
    answer: "WhatsApp: +39 346 529 6610 | Email: hipsterzone.conversano@gmail.com | In store: Via Fratelli Melillo 1C, Conversano. Rispondiamo in 24 ore.",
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
      { threshold: 0.2 }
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
      className="section-padding bg-[#1a1a1a] relative overflow-hidden"
    >
      {/* Magenta accent line on left */}
      <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-[#ff00aa]/30" />

      {/* Subtle pattern */}
      <div 
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `
            linear-gradient(hsl(320 100% 50% / 0.5) 1px, transparent 1px),
            linear-gradient(90deg, hsl(320 100% 50% / 0.5) 1px, transparent 1px)
          `,
          backgroundSize: "70px 70px"
        }}
      />

      <div className="max-w-3xl mx-auto relative z-10">
        {/* Section header */}
        <div className={`text-center mb-14 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          <h2 
            className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4"
            style={{ textShadow: "2px 4px 20px rgba(0,0,0,0.5)" }}
          >
            DOMANDE <span 
              style={{ 
                color: "#00d4ff",
                textShadow: "0 0 20px hsl(191 100% 50% / 0.6), 0 0 40px hsl(191 100% 50% / 0.3)"
              }}
            >FREQUENTI</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Tutto quello che devi sapere
          </p>
        </div>

        {/* FAQ Accordion - PREMIUM styling */}
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className={`border-2 border-[#0f2f2f] bg-[#1a1a1a]/90 data-[state=open]:border-primary transition-all duration-300 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ 
                transitionDelay: `${0.1 * (index + 1)}s`,
                boxShadow: "0 5px 25px rgba(0,0,0,0.4)"
              }}
            >
              <AccordionTrigger 
                className="px-6 py-5 font-display font-bold text-left text-foreground hover:text-primary hover:no-underline [&>svg]:text-primary [&>svg]:w-6 [&>svg]:h-6 [&[data-state=open]]:text-primary"
                style={{ textShadow: "1px 1px 5px rgba(0,0,0,0.3)" }}
              >
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-6">
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {faq.answer}
                </p>
                {faq.cta && faq.ctaLink && (
                  <Button 
                    variant="neonOutline" 
                    size="sm"
                    onClick={() => window.open(faq.ctaLink, "_blank")}
                    style={{ boxShadow: "0 3px 15px rgba(0,0,0,0.3)" }}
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
