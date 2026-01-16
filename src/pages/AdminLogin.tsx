import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAdmin } from "@/contexts/AdminContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Lock, AlertCircle } from "lucide-react";
import logoImage from "@/assets/logo-hipster.jpg";

const AdminLogin = () => {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const { login, isAdmin } = useAdmin();
  const navigate = useNavigate();

  // Redirect if already logged in
  if (isAdmin) {
    navigate("/admin/panel");
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(password)) {
      navigate("/admin/panel");
    } else {
      setError(true);
      setPassword("");
    }
  };

  return (
    <div className="min-h-screen bg-[#1a1a1a] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div 
            className="w-24 h-24 rounded-full overflow-hidden border-2 border-[#ffff00]"
            style={{ boxShadow: '0 0 20px rgba(255,255,0,0.4)' }}
          >
            <img 
              src={logoImage} 
              alt="Hipster Zone" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Login Card */}
        <div 
          className="bg-[#222] border border-[#333] rounded-lg p-8"
          style={{ boxShadow: '0 0 40px rgba(0,0,0,0.5)' }}
        >
          <div className="flex items-center justify-center mb-6">
            <Lock className="w-6 h-6 text-[#ffff00] mr-2" />
            <h1 className="text-xl font-display text-white">Admin Access</h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError(false);
                }}
                className="bg-[#1a1a1a] border-[#444] text-white placeholder:text-gray-500 focus:border-[#ffff00] focus:ring-[#ffff00]"
              />
            </div>

            {error && (
              <div className="flex items-center text-red-500 text-sm">
                <AlertCircle className="w-4 h-4 mr-1" />
                Password errata
              </div>
            )}

            <Button
              type="submit"
              className="w-full bg-[#ffff00] text-black hover:bg-[#cccc00] font-display font-bold"
            >
              Accedi
            </Button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => navigate("/")}
              className="text-gray-500 hover:text-[#ffff00] text-sm transition-colors"
            >
              ← Torna al sito
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
