import { useRef, useCallback, useState } from "react";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import Konva from "konva";
import { Patch, PatchLibraryItem, GarmentType } from "./types";
import Canvas2D from "./Canvas2D";
import Canvas3D from "./Canvas3D";
import PatchLibrary from "./PatchLibrary";
import ControlPanel from "./ControlPanel";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Loader2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { uploadImage, saveDesign, updateDesign } from "@/lib/designStorage";

interface SplitCanvasViewProps {
  uploadedImage: string;
  garmentType: GarmentType;
  onBack: () => void;
  onClose: () => void;
}

const SplitCanvasView = ({ uploadedImage, garmentType, onBack, onClose }: SplitCanvasViewProps) => {
  const [patches, setPatches] = useState<Patch[]>([]);
  const [selectedPatchId, setSelectedPatchId] = useState<string | null>(null);
  const [undoStack, setUndoStack] = useState<Patch[][]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [savedDesignId, setSavedDesignId] = useState<string | null>(null);
  const [garmentImageUrl, setGarmentImageUrl] = useState<string | null>(null);
  const stageRef = useRef<Konva.Stage>(null);

  // Generate unique ID for patches
  const generateId = () => `patch-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

  // Add patch from library
  const handleAddPatch = useCallback((libraryPatch: PatchLibraryItem, x: number = 150, y: number = 150) => {
    if (patches.length >= 10) {
      toast({
        title: "Limite raggiunto",
        description: "Puoi aggiungere massimo 10 patch per design",
        variant: "destructive",
      });
      return;
    }

    // Save current state to undo stack
    setUndoStack((prev) => [...prev, patches]);

    const newPatch: Patch = {
      id: generateId(),
      name: libraryPatch.name,
      imageUrl: libraryPatch.imageUrl,
      libraryId: libraryPatch.id, // Store the library ID to get correct icon
      x,
      y,
      scale: 1,
      rotation: 0,
      zIndex: patches.length,
    };

    setPatches((prev) => [...prev, newPatch]);
    setSelectedPatchId(newPatch.id);

    toast({
      title: "Patch aggiunta!",
      description: `${libraryPatch.name} - trascinala per posizionarla`,
    });
  }, [patches]);

  // Update patch properties
  const handleUpdatePatch = useCallback((id: string, updates: Partial<Patch>) => {
    setPatches((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
  }, []);

  // Delete patch
  const handleDeletePatch = useCallback((id: string) => {
    setUndoStack((prev) => [...prev, patches]);
    setPatches((prev) => prev.filter((p) => p.id !== id));
    setSelectedPatchId(null);
    toast({
      title: "Patch eliminata",
      description: "La patch è stata rimossa dal design",
    });
  }, [patches]);

  // Delete selected patch
  const handleDeleteSelected = useCallback(() => {
    if (selectedPatchId) {
      handleDeletePatch(selectedPatchId);
    }
  }, [selectedPatchId, handleDeletePatch]);

  // Reset all patches
  const handleReset = useCallback(() => {
    if (patches.length > 0) {
      setUndoStack((prev) => [...prev, patches]);
      setPatches([]);
      setSelectedPatchId(null);
      toast({
        title: "Design resettato",
        description: "Tutte le patch sono state rimosse",
      });
    }
  }, [patches]);

  // Save design to cloud
  const handleSave = useCallback(async () => {
    setIsSaving(true);
    
    try {
      // First, upload the garment image if not already uploaded
      let imageUrl = garmentImageUrl;
      if (!imageUrl) {
        imageUrl = await uploadImage(uploadedImage, "garments");
        if (!imageUrl) {
          throw new Error("Failed to upload garment image");
        }
        setGarmentImageUrl(imageUrl);
      }

      // Get preview image from canvas
      let previewUrl: string | undefined;
      if (stageRef.current) {
        const previewDataUrl = stageRef.current.toDataURL({ pixelRatio: 1 });
        previewUrl = await uploadImage(previewDataUrl, "previews") || undefined;
      }

      if (savedDesignId) {
        // Update existing design
        const success = await updateDesign(savedDesignId, patches, previewUrl);
        if (success) {
          toast({
            title: "Design aggiornato!",
            description: "Le modifiche sono state salvate nel cloud",
          });
        } else {
          throw new Error("Failed to update design");
        }
      } else {
        // Save new design
        const designId = await saveDesign(imageUrl, garmentType, patches, previewUrl);
        if (designId) {
          setSavedDesignId(designId);
          toast({
            title: "Design salvato nel cloud!",
            description: "Puoi tornare quando vuoi per modificarlo",
          });
        } else {
          throw new Error("Failed to save design");
        }
      }
    } catch (error) {
      console.error("Error saving design:", error);
      toast({
        title: "Errore nel salvataggio",
        description: "Si è verificato un errore. Riprova più tardi.",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  }, [uploadedImage, garmentType, patches, garmentImageUrl, savedDesignId]);

  // Export 2D image
  const handleExport2D = useCallback(() => {
    if (stageRef.current) {
      const dataUrl = stageRef.current.toDataURL({ pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `hipsterzone-design-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
      
      toast({
        title: "Immagine scaricata!",
        description: "Controlla la cartella download",
      });
    }
  }, []);

  // Send via WhatsApp
  const handleWhatsApp = useCallback(() => {
    // First export the image
    if (stageRef.current) {
      const dataUrl = stageRef.current.toDataURL({ pixelRatio: 2 });
      
      // Create message
      const patchNames = patches.map((p) => p.name).join(", ");
      const message = encodeURIComponent(
        `🔥 HIPSTER ZONE - Nuovo Design Custom!\n\n` +
        `📦 Tipo: ${garmentType.toUpperCase()}\n` +
        `🎨 Patch: ${patchNames || "Nessuna"}\n\n` +
        `Voglio realizzare questo design! 🖤`
      );
      
      // Open WhatsApp with message
      window.open(`https://wa.me/393465296610?text=${message}`, "_blank");
      
      toast({
        title: "WhatsApp aperto!",
        description: "Allega l'immagine scaricata alla chat",
      });

      // Also trigger download so user can attach it
      const link = document.createElement("a");
      link.download = `hipsterzone-design-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
    }
  }, [garmentType, patches]);

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="h-full flex flex-col bg-[#1a1a1a]">
        {/* Header */}
        <div className="flex items-center justify-between p-3 border-b-2 border-[#0f2f2f]">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="w-8 h-8 flex items-center justify-center border border-muted/30 text-muted-foreground hover:text-foreground hover:border-secondary transition-colors"
            >
              <ArrowLeft size={16} />
            </button>
            <div>
              <h2 
                className="font-display font-bold text-lg text-foreground"
                style={{ textShadow: "0 0 10px hsl(60 100% 50% / 0.3)" }}
              >
                CREA IL TUO <span className="text-primary">DESIGN</span>
              </h2>
              <p className="text-[10px] text-muted-foreground">
                {garmentType.toUpperCase()} • {patches.length}/10 patch • Clicca patch per selezionare, X per eliminare
                {savedDesignId && <span className="text-green-400 ml-2">✓ Salvato</span>}
              </p>
            </div>
          </div>

          <Button
            variant="neonOutline"
            size="sm"
            onClick={onClose}
          >
            CHIUDI
          </Button>
        </div>

        {/* Main content */}
        <div className="flex-1 flex overflow-hidden">
          {/* Canvases */}
          <div className="flex-1 flex flex-col lg:flex-row gap-4 p-4 overflow-auto">
            {/* 2D Canvas */}
            <div className="flex-1 min-w-0">
              <Canvas2D
                uploadedImage={uploadedImage}
                patches={patches}
                selectedPatchId={selectedPatchId}
                onSelectPatch={setSelectedPatchId}
                onUpdatePatch={handleUpdatePatch}
                onAddPatch={handleAddPatch}
                onDeletePatch={handleDeletePatch}
                stageRef={stageRef}
              />
            </div>

            {/* 3D Canvas */}
            <div className="flex-1 min-w-0">
              <Canvas3D
                patches={patches}
                uploadedImage={uploadedImage}
                garmentType={garmentType}
              />
            </div>
          </div>

          {/* Patch Library - sidebar on desktop, bottom on mobile */}
          <div className="w-full lg:w-48 xl:w-56 flex-shrink-0 border-t-2 lg:border-t-0 border-[#0f2f2f]">
            <PatchLibrary onAddPatch={(patch) => handleAddPatch(patch)} />
          </div>
        </div>

        {/* Control Panel */}
        <ControlPanel
          selectedPatchId={selectedPatchId}
          onDeletePatch={handleDeleteSelected}
          onReset={handleReset}
          onSave={handleSave}
          onExport2D={handleExport2D}
          onWhatsApp={handleWhatsApp}
          stageRef={stageRef}
          isSaving={isSaving}
        />
      </div>
    </DndProvider>
  );
};

export default SplitCanvasView;
