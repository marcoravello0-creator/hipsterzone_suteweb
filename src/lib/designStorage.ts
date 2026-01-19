import { supabase } from "@/integrations/supabase/client";
import { GarmentType, Patch } from "@/components/customizer/types";

// Generate a simple unique ID
const generateSessionId = () => {
  return `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};


// Get or create session ID
const getSessionId = () => {
  let sessionId = localStorage.getItem("hipsterzone-session-id");
  if (!sessionId) {
    sessionId = generateSessionId();
    localStorage.setItem("hipsterzone-session-id", sessionId);
  }
  return sessionId;
};

// Convert base64/data URL to blob
const dataURLtoBlob = (dataURL: string): Blob => {
  const arr = dataURL.split(",");
  const mime = arr[0].match(/:(.*?);/)?.[1] || "image/png";
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }
  return new Blob([u8arr], { type: mime });
};

// Upload image to Supabase Storage
export const uploadImage = async (
  imageData: string | File,
  folder: "garments" | "previews"
): Promise<string | null> => {
  try {
    const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).substr(2, 9)}.png`;
    
    let fileToUpload: Blob | File;
    
    if (typeof imageData === "string") {
      // It's a data URL, convert to blob
      fileToUpload = dataURLtoBlob(imageData);
    } else {
      // It's already a File
      fileToUpload = imageData;
    }

    const { data, error } = await supabase.storage
      .from("customizer-designs")
      .upload(fileName, fileToUpload, {
        contentType: "image/png",
        upsert: false,
      });

    if (error) {
      console.error("Error uploading image:", error);
      return null;
    }

    // Get public URL
    const { data: urlData } = supabase.storage
      .from("customizer-designs")
      .getPublicUrl(data.path);

    return urlData.publicUrl;
  } catch (error) {
    console.error("Error in uploadImage:", error);
    return null;
  }
};

// Save design to database
export const saveDesign = async (
  garmentImageUrl: string,
  garmentType: GarmentType,
  patches: Patch[],
  previewImageUrl?: string
): Promise<string | null> => {
  try {
    const sessionId = getSessionId();

    // Convert patches to JSON-compatible format
    const patchesJson = JSON.parse(JSON.stringify(patches));

    const { data, error } = await supabase
      .from("customizer_designs")
      .insert([{
        garment_image_url: garmentImageUrl,
        garment_type: garmentType,
        patches: patchesJson,
        preview_image_url: previewImageUrl || null,
        session_id: sessionId,
      }])
      .select("id")
      .single();

    if (error) {
      console.error("Error saving design:", error);
      return null;
    }

    return data.id;
  } catch (error) {
    console.error("Error in saveDesign:", error);
    return null;
  }
};

// Update existing design
export const updateDesign = async (
  designId: string,
  patches: Patch[],
  previewImageUrl?: string
): Promise<boolean> => {
  try {
    const updateData: Record<string, unknown> = { patches };
    if (previewImageUrl) {
      updateData.preview_image_url = previewImageUrl;
    }

    const { error } = await supabase
      .from("customizer_designs")
      .update(updateData)
      .eq("id", designId);

    if (error) {
      console.error("Error updating design:", error);
      return false;
    }

    return true;
  } catch (error) {
    console.error("Error in updateDesign:", error);
    return false;
  }
};

// Load designs for current session
export const loadSessionDesigns = async () => {
  try {
    const sessionId = getSessionId();

    const { data, error } = await supabase
      .from("customizer_designs")
      .select("*")
      .eq("session_id", sessionId)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error loading designs:", error);
      return [];
    }

    return data || [];
  } catch (error) {
    console.error("Error in loadSessionDesigns:", error);
    return [];
  }
};

// Load single design by ID
export const loadDesign = async (designId: string) => {
  try {
    const { data, error } = await supabase
      .from("customizer_designs")
      .select("*")
      .eq("id", designId)
      .maybeSingle();

    if (error) {
      console.error("Error loading design:", error);
      return null;
    }

    return data;
  } catch (error) {
    console.error("Error in loadDesign:", error);
    return null;
  }
};
