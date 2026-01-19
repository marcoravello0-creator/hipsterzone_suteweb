import { useDrag } from "react-dnd";
import { PATCH_LIBRARY, PatchLibraryItem } from "./types";
import { LucideIcon } from "lucide-react";
import { 
  Skull, Flame, Flower2, Bug, Eye, Zap, 
  Star, Heart, Cross, Link, Bird, Sword 
} from "lucide-react";

// Map patch IDs to Lucide icons as placeholders
const ICON_MAP: Record<string, LucideIcon> = {
  "skull-1": Skull,
  "flame-1": Flame,
  "rose-1": Flower2,
  "snake-1": Bug,
  "eye-1": Eye,
  "lightning-1": Zap,
  "star-1": Star,
  "heart-1": Heart,
  "cross-1": Cross,
  "chain-1": Link,
  "wings-1": Bird,
  "dagger-1": Sword,
};

interface DraggablePatchProps {
  patch: PatchLibraryItem;
  onAddPatch: (patch: PatchLibraryItem) => void;
}

const DraggablePatch = ({ patch, onAddPatch }: DraggablePatchProps) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: "PATCH",
    item: patch,
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }), [patch]);

  const IconComponent = ICON_MAP[patch.id] || Star;

  return (
    <div
      ref={drag}
      onClick={() => onAddPatch(patch)}
      className={`
        group flex flex-col items-center justify-center gap-2 p-3
        border-2 border-[#0f2f2f] bg-[#1a1a1a] cursor-grab
        transition-all duration-200
        hover:border-secondary hover:bg-[#0f2f2f]/50
        hover:shadow-[0_0_15px_hsl(191,100%,50%,0.3)]
        active:cursor-grabbing
        ${isDragging ? "opacity-50 scale-95" : "opacity-100"}
      `}
      title={`Aggiungi ${patch.name}`}
    >
      <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center text-secondary group-hover:text-primary transition-colors">
        <IconComponent size={28} />
      </div>
      <span className="text-[10px] md:text-xs text-muted-foreground text-center font-display tracking-wide truncate w-full">
        {patch.name}
      </span>
    </div>
  );
};

interface PatchLibraryProps {
  onAddPatch: (patch: PatchLibraryItem) => void;
}

const PatchLibrary = ({ onAddPatch }: PatchLibraryProps) => {
  return (
    <div className="h-full flex flex-col bg-[#1a1a1a] border-l-2 border-[#0f2f2f]">
      <div className="p-3 border-b-2 border-[#0f2f2f]">
        <h3 
          className="font-display font-bold text-sm text-foreground"
          style={{ textShadow: "0 0 10px hsl(60 100% 50% / 0.3)" }}
        >
          LIBRERIA PATCH
        </h3>
        <p className="text-[10px] text-muted-foreground mt-1">
          Trascina o clicca per aggiungere
        </p>
      </div>
      
      <div className="flex-1 overflow-y-auto p-2">
        <div className="grid grid-cols-2 gap-2">
          {PATCH_LIBRARY.map((patch) => (
            <DraggablePatch 
              key={patch.id} 
              patch={patch} 
              onAddPatch={onAddPatch}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PatchLibrary;
