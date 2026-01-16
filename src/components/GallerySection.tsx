import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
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

  const filteredItems = selectedCategory === "tutti" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  return (
    <section id="gallery" className="section-padding bg-background bg-grid-pattern">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            LA <span className="text-neon-magenta">GALLERIA</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Ogni pezzo racconta una storia. Clicca per scoprire il processo.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-6 py-3 font-display font-bold text-sm tracking-wider transition-all duration-300 border-2 ${
                selectedCategory === cat.id
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-transparent text-foreground border-border hover:border-secondary hover:text-secondary"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className={`group relative aspect-square overflow-hidden border-2 border-border bg-card transition-all duration-500 hover:border-secondary hover:-translate-y-2 opacity-0 animate-fade-in ${
                index % 3 === 1 ? "diagonal-cut" : ""
              }`}
              style={{ 
                animationDelay: `${0.1 * (index + 1)}s`,
                animationFillMode: "both"
              }}
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

              {/* Neon border glow on hover */}
              <div 
                className="absolute inset-0 border-2 border-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ boxShadow: "inset 0 0 30px hsl(var(--neon-cyan) / 0.3)" }}
              />

              {/* Title overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-display font-bold text-lg text-foreground mb-1 group-hover:text-secondary transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground capitalize">
                  {item.category}
                </p>
              </div>

              {/* Click indicator */}
              <div className="absolute top-4 right-4 w-8 h-8 border-2 border-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-foreground text-lg">+</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Story Modal */}
      <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-background border-2 border-border p-0">
          {selectedItem && (
            <>
              {/* Close button */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-50 w-10 h-10 flex items-center justify-center bg-background border-2 border-border hover:border-primary transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Hero image */}
              <div className="relative aspect-video w-full">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
              </div>

              {/* Content */}
              <div className="p-8 space-y-8">
                <DialogHeader>
                  <DialogTitle className="font-display font-bold text-3xl text-foreground">
                    {selectedItem.title}
                  </DialogTitle>
                  <p className="text-secondary font-display text-sm uppercase tracking-wider">
                    {selectedItem.category}
                  </p>
                </DialogHeader>

                {/* Story sections */}
                <div className="space-y-6">
                  {/* Client */}
                  <div className="border-l-4 border-primary pl-4">
                    <h4 className="font-display font-bold text-sm text-muted-foreground mb-1 uppercase tracking-wider">
                      Cliente
                    </h4>
                    <p className="text-foreground">{selectedItem.client}</p>
                  </div>

                  {/* Request */}
                  <div className="border-l-4 border-secondary pl-4">
                    <h4 className="font-display font-bold text-sm text-muted-foreground mb-1 uppercase tracking-wider">
                      La Richiesta
                    </h4>
                    <p className="text-foreground font-serif italic">
                      "{selectedItem.request}"
                    </p>
                  </div>

                  {/* Transformation */}
                  <div className="border-l-4 border-accent pl-4">
                    <h4 className="font-display font-bold text-sm text-muted-foreground mb-1 uppercase tracking-wider">
                      La Trasformazione
                    </h4>
                    <p className="text-muted-foreground leading-relaxed">
                      {selectedItem.transformation}
                    </p>
                  </div>

                  {/* Declaration */}
                  <div className="bg-card p-6 border-2 border-border">
                    <h4 className="font-display font-bold text-sm text-muted-foreground mb-2 uppercase tracking-wider">
                      La Dichiarazione
                    </h4>
                    <blockquote className="text-foreground font-serif italic text-lg">
                      "{selectedItem.declaration}"
                    </blockquote>
                  </div>
                </div>

                {/* CTA */}
                <div className="pt-4">
                  <Button 
                    variant="hero" 
                    size="lg" 
                    className="w-full"
                    onClick={() => window.open("https://wa.me/393465296610", "_blank")}
                  >
                    VUOI UNO COME QUESTO?
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default GallerySection;
