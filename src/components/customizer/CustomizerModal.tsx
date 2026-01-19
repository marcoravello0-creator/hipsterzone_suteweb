import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { GarmentType } from "./types";
import UploadStep from "./UploadStep";
import GarmentTypeSelector from "./GarmentTypeSelector";
import SplitCanvasView from "./SplitCanvasView";

type Step = "upload" | "garment-select" | "customizer";

interface CustomizerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CustomizerModal = ({ isOpen, onClose }: CustomizerModalProps) => {
  const [step, setStep] = useState<Step>("upload");
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [garmentType, setGarmentType] = useState<GarmentType | null>(null);

  const handleUpload = (imageUrl: string) => {
    setUploadedImage(imageUrl);
    setStep("garment-select");
  };

  const handleGarmentSelect = (type: GarmentType) => {
    setGarmentType(type);
    setStep("customizer");
  };

  const handleBack = () => {
    if (step === "garment-select") {
      setStep("upload");
    } else if (step === "customizer") {
      setStep("garment-select");
    }
  };

  const handleClose = () => {
    // Reset state on close
    setStep("upload");
    setUploadedImage(null);
    setGarmentType(null);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent 
        className="max-w-[95vw] w-full h-[90vh] p-0 bg-[#1a1a1a] border-2 border-[#0f2f2f] overflow-hidden"
        style={{ maxWidth: step === "customizer" ? "1400px" : "600px" }}
      >
        {step === "upload" && (
          <UploadStep onUpload={handleUpload} onBack={handleClose} />
        )}

        {step === "garment-select" && uploadedImage && (
          <GarmentTypeSelector
            uploadedImage={uploadedImage}
            onSelect={handleGarmentSelect}
            onBack={handleBack}
          />
        )}

        {step === "customizer" && uploadedImage && garmentType && (
          <SplitCanvasView
            uploadedImage={uploadedImage}
            garmentType={garmentType}
            onBack={handleBack}
            onClose={handleClose}
          />
        )}
      </DialogContent>
    </Dialog>
  );
};

export default CustomizerModal;
