import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface SiteContent {
  hero: {
    title1: string;
    title2: string;
    description: string;
    buttonText: string;
  };
  transformation: {
    title: string;
    subtitle: string;
    description: string;
  };
  services: {
    title: string;
    subtitle: string;
    items: Array<{
      title: string;
      description: string;
    }>;
  };
  gallery: {
    title: string;
    subtitle: string;
  };
  faq: {
    title: string;
    subtitle: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };
  footer: {
    whatsapp: string;
    instagram: string;
    email: string;
  };
}

interface AdminContextType {
  isAdmin: boolean;
  isEditing: boolean;
  content: SiteContent;
  login: (password: string) => boolean;
  logout: () => void;
  toggleEditing: () => void;
  updateContent: (section: keyof SiteContent, data: any) => void;
  uploadedImages: string[];
  addUploadedImage: (url: string) => void;
}

const defaultContent: SiteContent = {
  hero: {
    title1: "NON FACCIO SOLO VESTITI",
    title2: "RENDO LE PERSONE RICONOSCIBILI",
    description: "Trasformo il tuo guardaroba in una dichiarazione di stile unica.",
    buttonText: "Scopri Come Funziona"
  },
  transformation: {
    title: "La Trasformazione",
    subtitle: "Prima & Dopo",
    description: "Guarda come trasformo look ordinari in stili unici e personali."
  },
  services: {
    title: "I Miei Servizi",
    subtitle: "Cosa Posso Fare Per Te",
    items: []
  },
  gallery: {
    title: "Galleria",
    subtitle: "I Miei Lavori"
  },
  faq: {
    title: "FAQ",
    subtitle: "Domande Frequenti",
    items: []
  },
  footer: {
    whatsapp: "393465296610",
    instagram: "@hipsterzone",
    email: "info@hipsterzone.it"
  }
};

const AdminContext = createContext<AdminContextType | undefined>(undefined);

const ADMIN_PASSWORD = "hipsterzone";
const STORAGE_KEY = "hz_admin_content";
const AUTH_KEY = "hz_admin_auth";

export const AdminProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState<SiteContent>(defaultContent);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);

  // Load saved content on mount
  useEffect(() => {
    const savedContent = localStorage.getItem(STORAGE_KEY);
    if (savedContent) {
      try {
        setContent({ ...defaultContent, ...JSON.parse(savedContent) });
      } catch (e) {
        console.error("Failed to parse saved content");
      }
    }

    const savedAuth = sessionStorage.getItem(AUTH_KEY);
    if (savedAuth === "true") {
      setIsAdmin(true);
    }
  }, []);

  // Save content when it changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
  }, [content]);

  const login = (password: string): boolean => {
    if (password === ADMIN_PASSWORD) {
      setIsAdmin(true);
      sessionStorage.setItem(AUTH_KEY, "true");
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAdmin(false);
    setIsEditing(false);
    sessionStorage.removeItem(AUTH_KEY);
  };

  const toggleEditing = () => {
    setIsEditing(!isEditing);
  };

  const updateContent = (section: keyof SiteContent, data: any) => {
    setContent(prev => ({
      ...prev,
      [section]: { ...prev[section], ...data }
    }));
  };

  const addUploadedImage = (url: string) => {
    setUploadedImages(prev => [...prev, url]);
  };

  return (
    <AdminContext.Provider value={{
      isAdmin,
      isEditing,
      content,
      login,
      logout,
      toggleEditing,
      updateContent,
      uploadedImages,
      addUploadedImage
    }}>
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error("useAdmin must be used within AdminProvider");
  }
  return context;
};
