import { useRef, useEffect, useState, useCallback } from "react";
import { useDrop } from "react-dnd";
import { Stage, Layer, Image as KonvaImage, Transformer, Rect } from "react-konva";
import { Patch, PatchLibraryItem } from "./types";
import { 
  Skull, Flame, Flower2, Bug, Eye, Zap, 
  Star, Heart, Cross, Link, Bird, Sword 
} from "lucide-react";
import Konva from "konva";

// Icon to SVG data URL converter
const iconToDataUrl = (iconId: string): string => {
  const iconSvgs: Record<string, string> = {
    "skull-1": `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#00d4ff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><path d="M8 20v2h8v-2"/><path d="m12.5 17-.5-1-.5 1h1z"/><path d="M16 20a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20"/></svg>`,
    "flame-1": `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#ff6b35" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
    "rose-1": `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#ff00aa" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 7.5a4.5 4.5 0 1 1 4.5 4.5M12 7.5A4.5 4.5 0 1 0 7.5 12M12 7.5V9m-4.5 3a4.5 4.5 0 1 0 4.5 4.5M7.5 12H9m7.5 0a4.5 4.5 0 1 1-4.5 4.5m4.5-4.5H15m-3 4.5V15"/><circle cx="12" cy="12" r="3"/><path d="m8 16 1.5-1.5"/><path d="M14.5 9.5 16 8"/><path d="m8 8 1.5 1.5"/><path d="M14.5 14.5 16 16"/></svg>`,
    "snake-1": `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#22c55e" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m8 2 1.88 1.88"/><path d="M14.12 3.88 16 2"/><path d="M9 7.13v-1a3.003 3.003 0 1 1 6 0v1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6"/><path d="M12 20v-9"/><path d="M6.53 9C4.6 8.8 3 7.1 3 5"/><path d="M6 13H2"/><path d="M3 21c0-2.1 1.7-3.9 3.8-4"/><path d="M20.97 5c0 2.1-1.6 3.8-3.5 4"/><path d="M22 13h-4"/><path d="M17.2 17c2.1.1 3.8 1.9 3.8 4"/></svg>`,
    "eye-1": `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#a855f7" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>`,
    "lightning-1": `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#facc15" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg>`,
    "star-1": `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#facc15" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    "heart-1": `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
    "cross-1": `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11 2a2 2 0 0 0-2 2v5H4a2 2 0 0 0-2 2v2c0 1.1.9 2 2 2h5v5c0 1.1.9 2 2 2h2a2 2 0 0 0 2-2v-5h5a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-5V4a2 2 0 0 0-2-2h-2z"/></svg>`,
    "chain-1": `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
    "wings-1": `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#00d4ff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M16 7h.01"/><path d="M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20"/><path d="m20 7 2 .5-2 .5"/><path d="M10 18v3"/><path d="M14 17.75V21"/><path d="M7 18a6 6 0 0 0 3.84-10.61"/></svg>`,
    "dagger-1": `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 17.5 3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="m16 16 4 4"/><path d="m19 21 2-2"/></svg>`,
  };
  
  const svg = iconSvgs[iconId] || iconSvgs["star-1"];
  return `data:image/svg+xml;base64,${btoa(svg)}`;
};

interface Canvas2DProps {
  uploadedImage: string;
  patches: Patch[];
  selectedPatchId: string | null;
  onSelectPatch: (id: string | null) => void;
  onUpdatePatch: (id: string, updates: Partial<Patch>) => void;
  onAddPatch: (patch: PatchLibraryItem, x: number, y: number) => void;
  onDeletePatch: (id: string) => void;
  stageRef: React.RefObject<Konva.Stage>;
}

const Canvas2D = ({ 
  uploadedImage, 
  patches, 
  selectedPatchId, 
  onSelectPatch,
  onUpdatePatch,
  onAddPatch,
  onDeletePatch,
  stageRef
}: Canvas2DProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const transformerRef = useRef<Konva.Transformer>(null);
  const [stageSize, setStageSize] = useState({ width: 400, height: 400 });
  const [bgImage, setBgImage] = useState<HTMLImageElement | null>(null);
  const [patchImages, setPatchImages] = useState<Record<string, HTMLImageElement>>({});

  // Set up drop target
  const [, drop] = useDrop(() => ({
    accept: "PATCH",
    drop: (item: PatchLibraryItem, monitor) => {
      const offset = monitor.getClientOffset();
      const containerRect = containerRef.current?.getBoundingClientRect();
      if (offset && containerRect) {
        const x = offset.x - containerRect.left;
        const y = offset.y - containerRect.top;
        onAddPatch(item, x, y);
      }
    },
  }), [onAddPatch]);

  // Resize handler
  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        const { width, height } = containerRef.current.getBoundingClientRect();
        setStageSize({ width, height: Math.min(height, width) });
      }
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  // Load background image
  useEffect(() => {
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.src = uploadedImage;
    img.onload = () => setBgImage(img);
  }, [uploadedImage]);

  // Load patch images
  useEffect(() => {
    patches.forEach((patch) => {
      if (!patchImages[patch.id]) {
        const img = new window.Image();
        img.crossOrigin = "anonymous";
        img.src = iconToDataUrl(patch.id.split("-")[0] + "-1");
        img.onload = () => {
          setPatchImages((prev) => ({ ...prev, [patch.id]: img }));
        };
      }
    });
  }, [patches, patchImages]);

  // Update transformer when selection changes
  useEffect(() => {
    if (selectedPatchId && transformerRef.current && stageRef.current) {
      const node = stageRef.current.findOne(`#${selectedPatchId}`);
      if (node) {
        transformerRef.current.nodes([node]);
        transformerRef.current.getLayer()?.batchDraw();
      }
    } else if (transformerRef.current) {
      transformerRef.current.nodes([]);
    }
  }, [selectedPatchId, stageRef]);

  // Handle click on stage to deselect
  const handleStageClick = (e: Konva.KonvaEventObject<MouseEvent>) => {
    if (e.target === e.target.getStage() || e.target.attrs.id === "background") {
      onSelectPatch(null);
    }
  };

  // Handle keyboard delete
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.key === "Delete" || e.key === "Backspace") && selectedPatchId) {
        onDeletePatch(selectedPatchId);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedPatchId, onDeletePatch]);

  const setDropRef = useCallback((node: HTMLDivElement | null) => {
    containerRef.current = node;
    drop(node);
  }, [drop]);

  return (
    <div 
      ref={setDropRef}
      className="relative w-full aspect-square border-4 border-secondary bg-[#0f2f2f]/30"
      style={{ boxShadow: "0 0 40px rgba(0, 212, 255, 0.3)" }}
    >
      <div className="absolute top-2 left-2 z-10 px-2 py-1 bg-[#1a1a1a]/80 border border-secondary/30">
        <span className="text-[10px] text-secondary font-display tracking-wider">2D PREVIEW</span>
      </div>

      <Stage
        ref={stageRef}
        width={stageSize.width}
        height={stageSize.height}
        onClick={handleStageClick}
        onTap={handleStageClick}
      >
        <Layer>
          {/* Grid pattern background */}
          <Rect
            id="background"
            width={stageSize.width}
            height={stageSize.height}
            fill="#1a1a1a"
          />

          {/* User's uploaded image */}
          {bgImage && (
            <KonvaImage
              id="garment"
              image={bgImage}
              width={stageSize.width}
              height={stageSize.height}
              listening={false}
            />
          )}

          {/* Patches */}
          {patches.map((patch) => {
            const img = patchImages[patch.id];
            if (!img) return null;
            
            return (
              <KonvaImage
                key={patch.id}
                id={patch.id}
                image={img}
                x={patch.x}
                y={patch.y}
                width={60 * patch.scale}
                height={60 * patch.scale}
                rotation={patch.rotation}
                draggable
                onClick={() => onSelectPatch(patch.id)}
                onTap={() => onSelectPatch(patch.id)}
                onDragEnd={(e) => {
                  onUpdatePatch(patch.id, {
                    x: e.target.x(),
                    y: e.target.y(),
                  });
                }}
                onTransformEnd={(e) => {
                  const node = e.target;
                  const scaleX = node.scaleX();
                  const scaleY = node.scaleY();
                  
                  // Reset scale to 1 and update patch scale
                  node.scaleX(1);
                  node.scaleY(1);
                  
                  onUpdatePatch(patch.id, {
                    x: node.x(),
                    y: node.y(),
                    scale: patch.scale * Math.max(scaleX, scaleY),
                    rotation: node.rotation(),
                  });
                }}
              />
            );
          })}

          {/* Transformer for selected patch */}
          <Transformer
            ref={transformerRef}
            boundBoxFunc={(oldBox, newBox) => {
              // Limit resize
              if (newBox.width < 30 || newBox.height < 30) {
                return oldBox;
              }
              if (newBox.width > 200 || newBox.height > 200) {
                return oldBox;
              }
              return newBox;
            }}
            rotateEnabled={true}
            enabledAnchors={["top-left", "top-right", "bottom-left", "bottom-right"]}
            borderStroke="#faff00"
            borderStrokeWidth={2}
            anchorFill="#faff00"
            anchorStroke="#1a1a1a"
            anchorSize={10}
            rotateAnchorOffset={20}
          />
        </Layer>
      </Stage>
    </div>
  );
};

export default Canvas2D;
