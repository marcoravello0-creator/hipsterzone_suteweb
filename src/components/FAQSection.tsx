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
    answer: "Dipende dal rework. Un rework semplice da €50-150. Pezzi unici e complessi da €200+. Parliamo prima, niente sorprese. Ogni progetto è diverso.",
    cta: "Chiedimi il Prezzo",
  },
  {
    question: "Quanto tempo ci vuole?",
    answer: "1-2 settimane per rework semplici, fino a 1 mese per pezzi complessi. Se hai urgenza, parliamo e troviamo una soluzione.",
    cta: "Urgenza? Contattami",
  },
  {
    question: "Non so cosa chiedere, come funziona?",
    answer: "Perfetto. Vieni in store e guardiamo insieme il tuo capo e il tuo stile. O manda una foto del capo + una del tuo stile aesthetic, io propongo.",
    cta: "Prenota Consulenza Gratuita",
  },
  {
    question: "È veramente unico e irripetibile?",
    answer: "Sì. Ogni pezzo è fatto a mano, per TE. Non esiste un altro identico. Quando va via, non torna. È una dichiarazione, non un prodotto.",
  },
  {
    question: "Potete spedire fuori Conversano?",
    answer: "Sì, spediamo in tutta Italia con tracciamento. Anche EU con discussione preventiva.",
  },
  {
    question: "Come contatto? Qual è il processo?",
    answer: "WhatsApp: +39 346 529 6610 | Email: hipsterzone.conversano@gmail.com | In store: Via Fratelli Melillo 1C, Conversano. Rispondiamo in 24 ore.",
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="section-padding bg-background">
      <div className="max-w-3xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            DOMANDE <span className="text-secondary">FREQUENTI</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Tutto quello che devi sapere
          </p>
        </div>

        {/* FAQ Accordion */}
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border-2 border-border bg-transparent data-[state=open]:border-primary transition-colors duration-300"
            >
              <AccordionTrigger className="px-6 py-5 font-display font-bold text-left text-foreground hover:text-primary hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-6">
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {faq.answer}
                </p>
                {faq.cta && (
                  <Button variant="neonOutline" size="sm">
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
