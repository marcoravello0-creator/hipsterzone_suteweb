import { useRef, useEffect, useState, useCallback } from "react";
import { useDrop } from "react-dnd";
import { Stage, Layer, Image as KonvaImage, Transformer, Rect, Group, Text } from "react-konva";
import { Patch, PatchLibraryItem, getPatchSvgUrl } from "./types";
import Konva from "konva";
import { X } from "lucide-react";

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

  // Load patch images - use the libraryId to get correct SVG
  useEffect(() => {
    patches.forEach((patch) => {
      const key = `${patch.id}-${patch.libraryId}`;
      if (!patchImages[key]) {
        const img = new window.Image();
        img.crossOrigin = "anonymous";
        // Use the libraryId to get the correct patch SVG
        img.src = getPatchSvgUrl(patch.libraryId);
        img.onload = () => {
          setPatchImages((prev) => ({ ...prev, [key]: img }));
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

  // Get selected patch for delete button positioning
  const selectedPatch = patches.find(p => p.id === selectedPatchId);

  return (
    <div 
      ref={setDropRef}
      className="relative w-full aspect-square border-4 border-secondary bg-[#0f2f2f]/30"
      style={{ boxShadow: "0 0 40px rgba(0, 212, 255, 0.3)" }}
    >
      <div className="absolute top-2 left-2 z-10 px-2 py-1 bg-[#1a1a1a]/80 border border-secondary/30">
        <span className="text-[10px] text-secondary font-display tracking-wider">2D PREVIEW</span>
      </div>

      {/* Delete button overlay - shown when patch is selected */}
      {selectedPatch && (
        <button
          onClick={() => onDeletePatch(selectedPatchId!)}
          className="absolute z-20 w-8 h-8 flex items-center justify-center bg-red-500 hover:bg-red-600 text-white transition-all shadow-lg border-2 border-white"
          style={{
            left: Math.min(Math.max(selectedPatch.x + (60 * selectedPatch.scale) - 8, 8), stageSize.width - 40),
            top: Math.max(selectedPatch.y - 12, 8),
          }}
          title="Elimina patch"
        >
          <X size={16} strokeWidth={3} />
        </button>
      )}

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
            const key = `${patch.id}-${patch.libraryId}`;
            const img = patchImages[key];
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

      {/* Help text */}
      {patches.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center text-muted-foreground text-sm bg-[#1a1a1a]/80 px-4 py-2">
            Trascina le patch dalla libreria
          </div>
        </div>
      )}
    </div>
  );
};

export default Canvas2D;
