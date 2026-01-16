import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { X } from "lucide-react";

// Gallery images
import rework1 from "@/assets/gallery/rework-1.jpg";
import rework2 from "@/assets/gallery/rework-2.jpg";
import rework3 from "@/assets/gallery/rework-3.jpg";
import rework4 from "@/assets/gallery/rework-4.jpg";
import rework5 from "@/assets/gallery/rework-5.jpg";
import rework6 from "@/assets/gallery/rework-6.jpg";
import rework7 from "@/assets/gallery/rework-7.jpg";
import rework8 from "@/assets/gallery/rework-8.jpg";
import rework9 from "@/assets/gallery/rework-9.jpg";

interface GalleryItem {
  id: number;
  image: string;
  title: string;
  category: "rework" | "custom" | "accessori";
  client: string;
  request: string;
  transformation: string;
  declaration: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    image: rework1,
    title: "Denim Phoenix",
    category: "rework",
    client: "@marco_ink",
    request: "Volevo che la mia vecchia giacca di jeans raccontasse chi sono diventato",
    transformation: "Ho aggiunto ricami della fenice su entrambi i lati, catene custom e patch ricamati a mano. Il pezzo è diventato un manifesto della sua rinascita personale.",
    declaration: "Quando la indosso, la gente si ferma. Non per la giacca, ma per quello che racconta.",
  },
  {
    id: 2,
    image: rework2,
    title: "Leather Wings",
    category: "custom",
    client: "@sara_tattoo",
    request: "Cerco un gilet che rappresenti il mio studio di tatuaggi",
    transformation: "Gilet in pelle dipinto a mano con ali incise e dettagli in metallo dorato. Ogni elemento racconta la sua arte.",
    declaration: "È diventato parte della mia identità professionale. I clienti lo riconoscono prima di me.",
  },
  {
    id: 3,
    image: rework3,
    title: "Military Soul",
    category: "rework",
    client: "Alessandro B.",
    request: "Questa giacca militare era di mio nonno. Volevo portarla nel presente.",
    transformation: "Ho preservato l'anima vintage aggiungendo patch moderni e ricami che raccontano la sua storia di viaggi e passioni.",
    declaration: "Ho la storia di famiglia addosso, ma con la mia firma.",
  },
  {
    id: 4,
    image: rework4,
    title: "Metal Collection",
    category: "accessori",
    client: "@punk_barber",
    request: "Voglio accessori unici per il mio look da barbiere",
    transformation: "Set completo di catene, fibbie custom e dettagli in metallo. Ogni pezzo è fatto a mano con precisione artigianale.",
    declaration: "Sono dettagli piccoli ma fanno tutta la differenza. I clienti li notano sempre.",
  },
  {
    id: 5,
    image: rework5,
    title: "Tactical Style",
    category: "rework",
    client: "@band_drummer",
    request: "La mia t-shirt della band preferita si stava rovinando",
    transformation: "L'ho trasformata in un pezzo militare con tasche funzionali, patch ricamati e rinforzi. Ora è indistruttibile.",
    declaration: "La porto sul palco ogni sera. È la mia armatura.",
  },
  {
    id: 6,
    image: rework6,
    title: "Creature Hoodie",
    category: "custom",
    client: "Luca M.",
    request: "Voglio una felpa che nessun altro ha. Qualcosa di unico e artistico.",
    transformation: "Felpa oversize con illustrazione dipinta a mano sul retro e dettagli floreali sulle maniche. Ogni linea è unica.",
    declaration: "La gente mi chiede sempre dove l'ho presa. Rispondo: 'È stata creata per me.'",
  },
  {
    id: 7,
    image: rework7,
    title: "Vintage Belt",
    category: "accessori",
    client: "@photographer_studio",
    request: "Cercavo una cintura che si abbinasse al mio stile vintage",
    transformation: "Cintura in cuoio lavorata a mano con fibbia custom in ottone e dettagli incisi. Invecchiata naturalmente.",
    declaration: "È l'accessorio che completa ogni outfit. Perfetta.",
  },
  {
    id: 8,
    image: rework8,
    title: "Shadow Blazer",
    category: "custom",
    client: "@event_manager",
    request: "Ho bisogno di un blazer elegante ma con carattere",
    transformation: "Blazer nero su misura con fodera custom e dettagli nascosti. Elegante di giorno, ribelle di sera.",
    declaration: "Lo uso per eventi importanti. Mi fa sentire potente.",
  },
  {
    id: 9,
    image: rework9,
    title: "Phoenix Denim",
    category: "rework",
    client: "@street_artist",
    request: "I miei jeans avevano bisogno di una nuova vita",
    transformation: "Jeans trasformati con ricami di uccelli stilizzati, distressing studiato e lacci laterali. Street art indossabile.",
    declaration: "Sono la mia tela mobile. Ogni passo è un'espressione.",
  },
];

const categories = [
  { id: "tutti", label: "Tutti i Rework" },
  { id: "rework", label: "Rework Narrativi" },
  { id: "custom", label: "Custom Build" },
  { id: "accessori", label: "Accessori" },
];

const GallerySection = () => {
  const [selectedCategory, setSelectedCategory] = useState("tutti");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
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

  const filteredItems = selectedCategory === "tutti" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  // Staggered grid layout
  const getItemStyle = (index: number) => {
    const patterns = [
      { marginTop: "0" },
      { marginTop: "40px" },
      { marginTop: "20px" },
      { marginTop: "60px" },
      { marginTop: "10px" },
      { marginTop: "50px" },
      { marginTop: "30px" },
      { marginTop: "0" },
      { marginTop: "45px" },
    ];
    return patterns[index % patterns.length];
  };

  return (
    <section 
      ref={sectionRef}
      id="gallery" 
      className="section-padding bg-[#1a1a1a] relative overflow-hidden"
    >
      {/* Background pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(hsl(191 100% 50% / 0.5) 1px, transparent 1px),
            linear-gradient(90deg, hsl(191 100% 50% / 0.5) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px"
        }}
      />

      {/* Magenta accent line */}
      <div className="absolute left-0 top-[20%] bottom-[20%] w-[4px] bg-gradient-to-b from-transparent via-[#ff00aa]/60 to-transparent" />

      {/* Decorative glows */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-accent/10 blur-[180px]" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-secondary/10 blur-[180px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <div className={`text-center mb-12 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          <h2 
            className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4"
            style={{ textShadow: "2px 4px 20px rgba(0,0,0,0.5)" }}
          >
            LA <span 
              style={{ 
                color: "#ff00aa",
                textShadow: "0 0 20px hsl(320 100% 50% / 0.6), 0 0 40px hsl(320 100% 50% / 0.3)"
              }}
            >GALLERIA</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Ogni pezzo racconta una storia. Clicca per scoprire il processo.
          </p>
        </div>

        {/* Filter buttons - PREMIUM styling */}
        <div className={`flex flex-wrap justify-center gap-3 mb-14 transition-all duration-700 delay-100 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-6 py-3 font-display font-bold text-sm tracking-wider transition-all duration-300 border-2 ${
                selectedCategory === cat.id
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-transparent text-foreground border-[#0f2f2f] hover:border-secondary hover:text-secondary"
              }`}
              style={selectedCategory === cat.id ? {
                boxShadow: "0 0 25px hsl(60 100% 50% / 0.5), 0 5px 20px rgba(0,0,0,0.4)"
              } : {}}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery grid - STAGGERED layout for visual interest */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredItems.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className={`group relative aspect-[4/5] overflow-hidden border-4 border-[#0f2f2f] bg-[#0f2f2f] transition-all duration-500 hover:border-[#00d4ff] hover:-translate-y-3 ${
                index % 3 === 1 ? "diagonal-cut-small" : ""
              } ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ 
                transitionDelay: `${0.08 * (index + 1)}s`,
                ...(window.innerWidth >= 1024 ? getItemStyle(index) : {}),
                boxShadow: "0 10px 40px rgba(0,0,0,0.5)"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = "0 20px 60px rgba(0,0,0,0.6), 0 0 50px hsl(191 100% 50% / 0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "0 10px 40px rgba(0,0,0,0.5)";
              }}
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-[#1a1a1a]/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

              {/* Neon border glow on hover */}
              <div 
                className="absolute inset-0 border-4 border-[#00d4ff] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ boxShadow: "inset 0 0 60px hsl(191 100% 50% / 0.3)" }}
              />

              {/* Title overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 
                  className="font-display font-bold text-xl text-foreground mb-1 group-hover:text-[#00d4ff] transition-colors"
                  style={{ textShadow: "2px 2px 10px rgba(0,0,0,0.8)" }}
                >
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground capitalize font-display tracking-wide">
                  {item.category}
                </p>
              </div>

              {/* Click indicator - corner accent */}
              <div className="absolute top-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <div className="absolute top-4 right-4 w-10 h-10 border-2 border-foreground flex items-center justify-center bg-[#1a1a1a]/90">
                  <span className="text-foreground text-xl font-bold">+</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Story Modal - PREMIUM with dramatic backdrop */}
      <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
        <DialogContent 
          className="max-w-3xl max-h-[90vh] overflow-y-auto bg-[#1a1a1a] border-4 border-[#0f2f2f] p-0"
          style={{
            boxShadow: "0 0 100px rgba(0,0,0,0.9), 0 0 60px hsl(191 100% 50% / 0.2)"
          }}
        >
          {selectedItem && (
            <div className="relative">
              {/* Close button */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-50 w-12 h-12 flex items-center justify-center bg-[#1a1a1a] border-2 border-[#0f2f2f] hover:border-primary hover:shadow-[0_0_20px_hsl(60,100%,50%,0.5)] transition-all"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Hero image */}
              <div className="relative aspect-video w-full">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-[#1a1a1a]/20 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-8 space-y-8">
                {/* Title */}
                <div>
                  <h3 
                    className="font-display font-bold text-3xl md:text-4xl text-foreground mb-2"
                    style={{ textShadow: "2px 2px 15px rgba(0,0,0,0.5)" }}
                  >
                    {selectedItem.title}
                  </h3>
                  <p 
                    className="font-display text-sm uppercase tracking-[0.15em]"
                    style={{ 
                      color: "#00d4ff",
                      textShadow: "0 0 10px hsl(191 100% 50% / 0.5)"
                    }}
                  >
                    {selectedItem.category}
                  </p>
                </div>

                {/* LA STORIA section */}
                <div className="space-y-6">
                  <h4 
                    className="font-display font-bold text-xl text-foreground border-b-2 border-[#0f2f2f] pb-2"
                    style={{ textShadow: "0 0 10px rgba(255,255,0,0.3)" }}
                  >
                    LA <span style={{ color: "#ffff00" }}>STORIA</span>
                  </h4>

                  {/* Client */}
                  <div className="border-l-4 border-primary pl-4">
                    <p className="font-display font-bold text-xs text-muted-foreground mb-1 uppercase tracking-wider">
                      Cliente
                    </p>
                    <p 
                      className="text-foreground text-lg"
                      style={{ color: "#ffff00", textShadow: "0 0 8px hsl(60 100% 50% / 0.4)" }}
                    >
                      {selectedItem.client}
                    </p>
                  </div>

                  {/* Request */}
                  <div className="border-l-4 border-secondary pl-4">
                    <p className="font-display font-bold text-xs text-muted-foreground mb-1 uppercase tracking-wider">
                      La Richiesta
                    </p>
                    <p className="text-foreground font-serif italic text-lg">
                      "{selectedItem.request}"
                    </p>
                  </div>

                  {/* Transformation */}
                  <div className="border-l-4 border-accent pl-4">
                    <p className="font-display font-bold text-xs text-muted-foreground mb-1 uppercase tracking-wider">
                      La Trasformazione
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      {selectedItem.transformation}
                    </p>
                  </div>

                  {/* Declaration - highlighted */}
                  <div 
                    className="bg-[#0f2f2f] p-6 border-2 border-[#0f2f2f]"
                    style={{ boxShadow: "inset 0 0 30px rgba(0,212,255,0.05)" }}
                  >
                    <p className="font-display font-bold text-xs text-muted-foreground mb-3 uppercase tracking-wider">
                      La Dichiarazione
                    </p>
                    <blockquote 
                      className="text-foreground font-serif italic text-xl leading-relaxed"
                      style={{ textShadow: "0 0 15px rgba(255,255,255,0.1)" }}
                    >
                      "{selectedItem.declaration}"
                    </blockquote>
                  </div>
                </div>

                {/* CTA - yellow button with glow */}
                <div className="pt-4">
                  <Button 
                    variant="hero" 
                    size="lg" 
                    className="w-full"
                    onClick={() => window.open("https://wa.me/393465296610?text=Ciao!%20Ho%20visto%20" + selectedItem.title + "%20nella%20galleria%20e%20vorrei%20uno%20simile!", "_blank")}
                    style={{
                      boxShadow: "0 0 30px hsl(60 100% 50% / 0.5), 0 10px 40px rgba(0,0,0,0.5)"
                    }}
                  >
                    VUOI UNO COME QUESTO?
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default GallerySection;
