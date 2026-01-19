import { useCallback, useState } from "react";
import { Upload, Image, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface UploadStepProps {
  onUpload: (imageUrl: string) => void;
  onBack: () => void;
}

const UploadStep = ({ onUpload, onBack }: UploadStepProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFile = useCallback((file: File) => {
    setError(null);
    
    // Validate file type
    if (!file.type.startsWith("image/")) {
      setError("Per favore carica un'immagine (JPG, PNG)");
      return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      setError("L'immagine deve essere inferiore a 10MB");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setPreview(result);
    };
    reader.readAsDataURL(file);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleConfirm = () => {
    if (preview) {
      onUpload(preview);
    }
  };

  const handleClear = () => {
    setPreview(null);
    setError(null);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] p-6">
      <h2 
        className="font-display font-bold text-2xl md:text-3xl text-foreground mb-2 text-center"
        style={{ textShadow: "0 0 20px hsl(191 100% 50% / 0.4)" }}
      >
        CARICA IL TUO <span className="text-secondary">INDUMENTO</span>
      </h2>
      <p className="text-muted-foreground text-sm mb-8 text-center">
        Carica una foto del capo che vuoi personalizzare
      </p>

      {!preview ? (
        <>
          <label
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`
              relative w-full max-w-md min-h-[300px] 
              flex flex-col items-center justify-center gap-4
              border-2 border-dashed cursor-pointer
              transition-all duration-300
              bg-[#0f2f2f]/20
              ${isDragging 
                ? "border-secondary bg-secondary/10 shadow-[0_0_30px_hsl(191,100%,50%,0.3)]" 
                : "border-secondary/50 hover:border-secondary hover:bg-[#0f2f2f]/40"
              }
            `}
          >
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleInputChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            
            <div 
              className="w-16 h-16 flex items-center justify-center text-secondary"
              style={{ filter: "drop-shadow(0 0 10px hsl(191 100% 50% / 0.5))" }}
            >
              <Upload size={48} strokeWidth={1.5} />
            </div>

            <div className="text-center">
              <p className="text-foreground font-display font-semibold mb-1">
                TRASCINA LA FOTO QUI
              </p>
              <p className="text-muted-foreground text-sm">
                o clicca per selezionare
              </p>
            </div>

            <div className="text-muted-foreground text-xs text-center mt-4">
              <p>Formati: JPG, PNG, WebP</p>
              <p>Dimensione massima: 10MB</p>
            </div>
          </label>

          {error && (
            <p className="text-red-500 text-sm mt-4">{error}</p>
          )}

          <div className="mt-8 text-center">
            <p className="text-muted-foreground text-sm mb-2">Esempi supportati:</p>
            <div className="flex flex-wrap justify-center gap-2 text-xs text-muted-foreground">
              <span className="px-3 py-1 border border-secondary/30 bg-secondary/5">T-shirt</span>
              <span className="px-3 py-1 border border-secondary/30 bg-secondary/5">Felpa</span>
              <span className="px-3 py-1 border border-secondary/30 bg-secondary/5">Giacca pelle</span>
              <span className="px-3 py-1 border border-secondary/30 bg-secondary/5">Maglione</span>
              <span className="px-3 py-1 border border-secondary/30 bg-secondary/5">Jeans</span>
            </div>
          </div>

          <Button 
            variant="neonOutline" 
            size="sm" 
            onClick={onBack}
            className="mt-8"
          >
            ANNULLA
          </Button>
        </>
      ) : (
        <div className="w-full max-w-md">
          <div className="relative border-2 border-secondary bg-[#0f2f2f]/20 p-4">
            <button
              onClick={handleClear}
              className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center bg-red-500/80 hover:bg-red-500 text-white transition-colors z-10"
            >
              <X size={16} />
            </button>
            
            <img 
              src={preview} 
              alt="Preview" 
              className="w-full h-auto max-h-[300px] object-contain mx-auto"
            />
          </div>

          <div className="flex gap-4 mt-6">
            <Button 
              variant="neonOutline" 
              size="default" 
              onClick={handleClear}
              className="flex-1"
            >
              CAMBIA FOTO
            </Button>
            <Button 
              variant="neonYellow" 
              size="default" 
              onClick={handleConfirm}
              className="flex-1"
            >
              CONTINUA
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UploadStep;
