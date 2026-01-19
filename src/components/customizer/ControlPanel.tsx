import { Button } from "@/components/ui/button";
import { 
  Save, Download, RotateCcw, MessageCircle, 
  Trash2, Loader2 
} from "lucide-react";
import Konva from "konva";

interface ControlPanelProps {
  selectedPatchId: string | null;
  onDeletePatch: () => void;
  onReset: () => void;
  onSave: () => void;
  onExport2D: () => void;
  onWhatsApp: () => void;
  stageRef: React.RefObject<Konva.Stage>;
  isSaving?: boolean;
}

const ControlPanel = ({
  selectedPatchId,
  onDeletePatch,
  onReset,
  onSave,
  onExport2D,
  onWhatsApp,
  stageRef,
  isSaving = false,
}: ControlPanelProps) => {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 p-3 bg-[#1a1a1a] border-t-2 border-[#0f2f2f]">
      {/* Patch controls - only show when patch selected */}
      {selectedPatchId && (
        <div className="flex items-center gap-2 px-3 py-1 border-r-2 border-[#0f2f2f]">
          <span className="text-[10px] text-muted-foreground font-display mr-2">PATCH:</span>
          <button
            onClick={onDeletePatch}
            className="w-8 h-8 flex items-center justify-center bg-red-500/20 border border-red-500/50 text-red-400 hover:bg-red-500/40 hover:text-red-300 transition-colors"
            title="Elimina patch"
          >
            <Trash2 size={14} />
          </button>
        </div>
      )}

      {/* Main actions */}
      <div className="flex items-center gap-2">
        <Button
          variant="neonOutline"
          size="sm"
          onClick={onReset}
          className="gap-1.5"
        >
          <RotateCcw size={14} />
          <span className="hidden sm:inline">RESET</span>
        </Button>

        <Button
          variant="neonOutline"
          size="sm"
          onClick={onSave}
          className="gap-1.5"
          disabled={isSaving}
        >
          {isSaving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
          <span className="hidden sm:inline">{isSaving ? "SALVATAGGIO..." : "SALVA"}</span>
        </Button>

        <Button
          variant="neonCyan"
          size="sm"
          onClick={onExport2D}
          className="gap-1.5"
        >
          <Download size={14} />
          <span className="hidden sm:inline">SCARICA</span>
        </Button>

        <Button
          variant="neonYellow"
          size="sm"
          onClick={onWhatsApp}
          className="gap-1.5"
        >
          <MessageCircle size={14} />
          <span className="hidden md:inline">INVIA SU WHATSAPP</span>
          <span className="inline md:hidden">WHATSAPP</span>
        </Button>
      </div>
    </div>
  );
};

export default ControlPanel;
