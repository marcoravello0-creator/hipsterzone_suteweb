// Types for the garment customizer

export type GarmentType = "t-shirt" | "felpa" | "giacca-pelle" | "maglione" | "jeans" | "altro";

export interface Patch {
  id: string;
  name: string;
  imageUrl: string;
  x: number;
  y: number;
  scale: number;
  rotation: number;
  zIndex: number;
}

export interface PatchLibraryItem {
  id: string;
  name: string;
  imageUrl: string;
  category: string;
}

export interface CustomizerState {
  uploadedImage: string | null;
  garmentType: GarmentType | null;
  patches: Patch[];
  selectedPatchId: string | null;
  undoStack: Patch[][];
  modelRotation: { x: number; y: number; z: number };
}

export const GARMENT_TYPES: { type: GarmentType; label: string; icon: string }[] = [
  { type: "t-shirt", label: "T-Shirt", icon: "👕" },
  { type: "felpa", label: "Felpa", icon: "🧥" },
  { type: "giacca-pelle", label: "Giacca Pelle", icon: "🧥" },
  { type: "maglione", label: "Maglione", icon: "🧶" },
  { type: "jeans", label: "Jeans", icon: "👖" },
  { type: "altro", label: "Altro", icon: "✨" },
];

// Placeholder patches - will be replaced with real images later
export const PATCH_LIBRARY: PatchLibraryItem[] = [
  { id: "skull-1", name: "Teschio Punk", imageUrl: "", category: "Teschi" },
  { id: "flame-1", name: "Fiamme", imageUrl: "", category: "Fuoco" },
  { id: "rose-1", name: "Rosa Nera", imageUrl: "", category: "Fiori" },
  { id: "snake-1", name: "Serpente", imageUrl: "", category: "Animali" },
  { id: "eye-1", name: "Occhio", imageUrl: "", category: "Mistico" },
  { id: "lightning-1", name: "Fulmine", imageUrl: "", category: "Simboli" },
  { id: "star-1", name: "Stella", imageUrl: "", category: "Simboli" },
  { id: "heart-1", name: "Cuore Anatomico", imageUrl: "", category: "Anatomia" },
  { id: "cross-1", name: "Croce", imageUrl: "", category: "Simboli" },
  { id: "chain-1", name: "Catena", imageUrl: "", category: "Metal" },
  { id: "wings-1", name: "Ali", imageUrl: "", category: "Fantasia" },
  { id: "dagger-1", name: "Pugnale", imageUrl: "", category: "Armi" },
];
