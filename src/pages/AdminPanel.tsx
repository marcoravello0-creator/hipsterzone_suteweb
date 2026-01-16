import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAdmin } from "@/contexts/AdminContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  LogOut, 
  Save, 
  Home, 
  Image, 
  FileText, 
  Settings,
  Upload,
  Trash2,
  Eye,
  EyeOff
} from "lucide-react";
import logoImage from "@/assets/logo-hipster.jpg";

const AdminPanel = () => {
  const { isAdmin, logout, content, updateContent, isEditing, toggleEditing } = useAdmin();
  const navigate = useNavigate();
  
  const [heroForm, setHeroForm] = useState(content.hero);
  const [transformationForm, setTransformationForm] = useState(content.transformation);
  const [footerForm, setFooterForm] = useState(content.footer);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!isAdmin) {
      navigate("/admin");
    }
  }, [isAdmin, navigate]);

  useEffect(() => {
    setHeroForm(content.hero);
    setTransformationForm(content.transformation);
    setFooterForm(content.footer);
  }, [content]);

  const handleSaveHero = () => {
    updateContent('hero', heroForm);
    showSaved();
  };

  const handleSaveTransformation = () => {
    updateContent('transformation', transformationForm);
    showSaved();
  };

  const handleSaveFooter = () => {
    updateContent('footer', footerForm);
    showSaved();
  };

  const showSaved = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  if (!isAdmin) return null;

  return (
    <div className="min-h-screen bg-[#1a1a1a] text-white">
      {/* Header */}
      <header className="bg-[#222] border-b border-[#333] px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full overflow-hidden border border-[#ffff00]">
            <img src={logoImage} alt="Logo" className="w-full h-full object-cover" />
          </div>
          <h1 className="font-display text-lg text-[#ffff00]">Admin Panel</h1>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={toggleEditing}
            className={`border-[#444] ${isEditing ? 'bg-[#ffff00] text-black' : 'text-white hover:bg-[#333]'}`}
          >
            {isEditing ? <EyeOff className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />}
            {isEditing ? "Disattiva Edit" : "Attiva Edit"}
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate("/")}
            className="border-[#444] text-white hover:bg-[#333]"
          >
            <Home className="w-4 h-4 mr-2" />
            Vai al Sito
          </Button>

          <Button
            variant="destructive"
            size="sm"
            onClick={handleLogout}
          >
            <LogOut className="w-4 h-4 mr-2" />
            Esci
          </Button>
        </div>
      </header>

      {/* Saved notification */}
      {saved && (
        <div className="fixed top-20 right-6 bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg z-50 animate-fade-in">
          ✓ Salvato con successo!
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-6xl mx-auto p-6">
        <Tabs defaultValue="hero" className="w-full">
          <TabsList className="w-full bg-[#222] border border-[#333] mb-6">
            <TabsTrigger value="hero" className="flex-1 data-[state=active]:bg-[#ffff00] data-[state=active]:text-black">
              <Home className="w-4 h-4 mr-2" />
              Hero
            </TabsTrigger>
            <TabsTrigger value="transformation" className="flex-1 data-[state=active]:bg-[#ffff00] data-[state=active]:text-black">
              <FileText className="w-4 h-4 mr-2" />
              Trasformazione
            </TabsTrigger>
            <TabsTrigger value="images" className="flex-1 data-[state=active]:bg-[#ffff00] data-[state=active]:text-black">
              <Image className="w-4 h-4 mr-2" />
              Immagini
            </TabsTrigger>
            <TabsTrigger value="footer" className="flex-1 data-[state=active]:bg-[#ffff00] data-[state=active]:text-black">
              <Settings className="w-4 h-4 mr-2" />
              Footer
            </TabsTrigger>
          </TabsList>

          {/* Hero Section Tab */}
          <TabsContent value="hero" className="space-y-6">
            <div className="bg-[#222] border border-[#333] rounded-lg p-6">
              <h2 className="text-lg font-display text-[#ffff00] mb-4">Sezione Hero</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Titolo 1</label>
                  <Input
                    value={heroForm.title1}
                    onChange={(e) => setHeroForm({ ...heroForm, title1: e.target.value })}
                    className="bg-[#1a1a1a] border-[#444] text-white"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Titolo 2</label>
                  <Input
                    value={heroForm.title2}
                    onChange={(e) => setHeroForm({ ...heroForm, title2: e.target.value })}
                    className="bg-[#1a1a1a] border-[#444] text-white"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Descrizione</label>
                  <Textarea
                    value={heroForm.description}
                    onChange={(e) => setHeroForm({ ...heroForm, description: e.target.value })}
                    className="bg-[#1a1a1a] border-[#444] text-white"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Testo Pulsante</label>
                  <Input
                    value={heroForm.buttonText}
                    onChange={(e) => setHeroForm({ ...heroForm, buttonText: e.target.value })}
                    className="bg-[#1a1a1a] border-[#444] text-white"
                  />
                </div>

                <Button onClick={handleSaveHero} className="bg-[#ffff00] text-black hover:bg-[#cccc00]">
                  <Save className="w-4 h-4 mr-2" />
                  Salva Hero
                </Button>
              </div>
            </div>
          </TabsContent>

          {/* Transformation Section Tab */}
          <TabsContent value="transformation" className="space-y-6">
            <div className="bg-[#222] border border-[#333] rounded-lg p-6">
              <h2 className="text-lg font-display text-[#ffff00] mb-4">Sezione Trasformazione</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Titolo</label>
                  <Input
                    value={transformationForm.title}
                    onChange={(e) => setTransformationForm({ ...transformationForm, title: e.target.value })}
                    className="bg-[#1a1a1a] border-[#444] text-white"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Sottotitolo</label>
                  <Input
                    value={transformationForm.subtitle}
                    onChange={(e) => setTransformationForm({ ...transformationForm, subtitle: e.target.value })}
                    className="bg-[#1a1a1a] border-[#444] text-white"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Descrizione</label>
                  <Textarea
                    value={transformationForm.description}
                    onChange={(e) => setTransformationForm({ ...transformationForm, description: e.target.value })}
                    className="bg-[#1a1a1a] border-[#444] text-white"
                  />
                </div>

                <Button onClick={handleSaveTransformation} className="bg-[#ffff00] text-black hover:bg-[#cccc00]">
                  <Save className="w-4 h-4 mr-2" />
                  Salva Trasformazione
                </Button>
              </div>
            </div>
          </TabsContent>

          {/* Images Tab */}
          <TabsContent value="images" className="space-y-6">
            <div className="bg-[#222] border border-[#333] rounded-lg p-6">
              <h2 className="text-lg font-display text-[#ffff00] mb-4">Gestione Immagini</h2>
              
              <div className="border-2 border-dashed border-[#444] rounded-lg p-8 text-center">
                <Upload className="w-12 h-12 text-gray-500 mx-auto mb-4" />
                <p className="text-gray-400 mb-4">
                  Per caricare immagini, attiva Lovable Cloud per abilitare lo storage
                </p>
                <p className="text-sm text-gray-500">
                  Le immagini attuali sono gestite tramite gli asset del progetto
                </p>
              </div>

              <div className="mt-6">
                <h3 className="text-sm text-gray-400 mb-3">Immagini correnti nel progetto:</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className="aspect-square bg-[#1a1a1a] rounded-lg border border-[#333] overflow-hidden">
                    <img src={logoImage} alt="Logo" className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Footer Tab */}
          <TabsContent value="footer" className="space-y-6">
            <div className="bg-[#222] border border-[#333] rounded-lg p-6">
              <h2 className="text-lg font-display text-[#ffff00] mb-4">Contatti & Footer</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Numero WhatsApp (senza +)</label>
                  <Input
                    value={footerForm.whatsapp}
                    onChange={(e) => setFooterForm({ ...footerForm, whatsapp: e.target.value })}
                    className="bg-[#1a1a1a] border-[#444] text-white"
                    placeholder="393465296610"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Instagram</label>
                  <Input
                    value={footerForm.instagram}
                    onChange={(e) => setFooterForm({ ...footerForm, instagram: e.target.value })}
                    className="bg-[#1a1a1a] border-[#444] text-white"
                    placeholder="@hipsterzone"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-400 mb-1 block">Email</label>
                  <Input
                    value={footerForm.email}
                    onChange={(e) => setFooterForm({ ...footerForm, email: e.target.value })}
                    className="bg-[#1a1a1a] border-[#444] text-white"
                    placeholder="info@hipsterzone.it"
                  />
                </div>

                <Button onClick={handleSaveFooter} className="bg-[#ffff00] text-black hover:bg-[#cccc00]">
                  <Save className="w-4 h-4 mr-2" />
                  Salva Footer
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default AdminPanel;
