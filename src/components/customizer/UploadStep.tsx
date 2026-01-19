import { useCallback, useState, useRef } from "react";
import { Upload, Camera, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface UploadStepProps {
  onUpload: (imageUrl: string) => void;
  onBack: () => void;
}

const UploadStep = ({ onUpload, onBack }: UploadStepProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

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
    stopCamera();
  };

  // Camera functions
  const startCamera = async () => {
    try {
      setError(null);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" } // Use back camera on mobile
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setIsCameraActive(true);
    } catch (err) {
      setError("Impossibile accedere alla fotocamera. Controlla i permessi.");
      console.error("Camera error:", err);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsCameraActive(false);
  };

  const capturePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement("canvas");
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.9);
        setPreview(dataUrl);
        stopCamera();
      }
    }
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
        Carica una foto o scattala direttamente
      </p>

      {!preview && !isCameraActive ? (
        <>
          {/* Upload/Camera options */}
          <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md mb-6">
            {/* File upload */}
            <label
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`
                relative flex-1 min-h-[200px] 
                flex flex-col items-center justify-center gap-3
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
                className="w-12 h-12 flex items-center justify-center text-secondary"
                style={{ filter: "drop-shadow(0 0 10px hsl(191 100% 50% / 0.5))" }}
              >
                <Upload size={36} strokeWidth={1.5} />
              </div>

              <div className="text-center">
                <p className="text-foreground font-display font-semibold text-sm mb-1">
                  CARICA FOTO
                </p>
                <p className="text-muted-foreground text-xs">
                  Trascina o clicca
                </p>
              </div>
            </label>

            {/* Camera button */}
            <button
              onClick={startCamera}
              className="flex-1 min-h-[200px] flex flex-col items-center justify-center gap-3 border-2 border-dashed border-primary/50 bg-[#0f2f2f]/20 hover:border-primary hover:bg-primary/10 transition-all duration-300"
            >
              <div 
                className="w-12 h-12 flex items-center justify-center text-primary"
                style={{ filter: "drop-shadow(0 0 10px hsl(60 100% 50% / 0.5))" }}
              >
                <Camera size={36} strokeWidth={1.5} />
              </div>

              <div className="text-center">
                <p className="text-foreground font-display font-semibold text-sm mb-1">
                  SCATTA FOTO
                </p>
                <p className="text-muted-foreground text-xs">
                  Usa la fotocamera
                </p>
              </div>
            </button>
          </div>

          {error && (
            <p className="text-red-500 text-sm mt-4">{error}</p>
          )}

          <div className="mt-4 text-center">
            <p className="text-muted-foreground text-xs mb-2">Formati: JPG, PNG, WebP • Max 10MB</p>
          </div>

          <Button 
            variant="neonOutline" 
            size="sm" 
            onClick={onBack}
            className="mt-6"
          >
            ANNULLA
          </Button>
        </>
      ) : isCameraActive ? (
        /* Camera view */
        <div className="w-full max-w-md">
          <div className="relative border-2 border-primary bg-black overflow-hidden">
            <video 
              ref={videoRef}
              className="w-full h-auto max-h-[350px] object-cover"
              autoPlay
              playsInline
              muted
            />
            
            {/* Camera overlay */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute inset-4 border-2 border-white/30" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 border-2 border-white/50" />
            </div>
          </div>

          <div className="flex gap-4 mt-6">
            <Button 
              variant="neonOutline" 
              size="default" 
              onClick={stopCamera}
              className="flex-1"
            >
              ANNULLA
            </Button>
            <Button 
              variant="neonYellow" 
              size="default" 
              onClick={capturePhoto}
              className="flex-1 gap-2"
            >
              <Camera size={18} />
              SCATTA
            </Button>
          </div>
        </div>
      ) : (
        /* Preview */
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
