import { useState } from "react";
import { Button } from "@/components/ui/button";
import { GarmentType, GARMENT_TYPES } from "./types";
import { Check } from "lucide-react";

interface GarmentTypeSelectorProps {
  uploadedImage: string;
  onSelect: (type: GarmentType) => void;
  onBack: () => void;
}

const GarmentTypeSelector = ({ uploadedImage, onSelect, onBack }: GarmentTypeSelectorProps) => {
  const [selected, setSelected] = useState<GarmentType>("t-shirt");

  const handleConfirm = () => {
    onSelect(selected);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] p-6">
      <h2 
        className="font-display font-bold text-2xl md:text-3xl text-foreground mb-2 text-center"
        style={{ textShadow: "0 0 20px hsl(191 100% 50% / 0.4)" }}
      >
        SELEZIONA IL <span className="text-secondary">TIPO</span>
      </h2>
      <p className="text-muted-foreground text-sm mb-8 text-center">
        Che tipo di indumento hai caricato?
      </p>

      {/* Preview of uploaded image */}
      <div className="w-32 h-32 mb-8 border-2 border-secondary/50 overflow-hidden">
        <img 
          src={uploadedImage} 
          alt="Uploaded garment" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Garment type grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 w-full max-w-lg mb-8">
        {GARMENT_TYPES.map((garment) => (
          <button
            key={garment.type}
            onClick={() => setSelected(garment.type)}
            className={`
              relative flex flex-col items-center justify-center gap-2 p-4 md:p-6
              border-2 transition-all duration-300
              ${selected === garment.type 
                ? "border-primary bg-primary/10 shadow-[0_0_20px_hsl(60,100%,50%,0.3)]" 
                : "border-[#0f2f2f] bg-[#1a1a1a] hover:border-secondary/50 hover:bg-[#0f2f2f]/30"
              }
            `}
          >
            {selected === garment.type && (
              <div className="absolute top-2 right-2 w-5 h-5 bg-primary flex items-center justify-center">
                <Check size={12} className="text-primary-foreground" />
              </div>
            )}
            
            <span className="text-2xl md:text-3xl">{garment.icon}</span>
            <span className={`
              font-display font-semibold text-xs md:text-sm tracking-wide
              ${selected === garment.type ? "text-primary" : "text-foreground"}
            `}>
              {garment.label.toUpperCase()}
            </span>
          </button>
        ))}
      </div>

      {/* Action buttons */}
      <div className="flex gap-4">
        <Button 
          variant="neonOutline" 
          size="default" 
          onClick={onBack}
        >
          INDIETRO
        </Button>
        <Button 
          variant="neonYellow" 
          size="default" 
          onClick={handleConfirm}
        >
          CONFERMA
        </Button>
      </div>
    </div>
  );
};

export default GarmentTypeSelector;
