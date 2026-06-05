import React, { useState } from "react";
import { motion } from "motion/react";
import { LogIn, HelpCircle, Phone, ArrowLeft } from "lucide-react";
import { ScreenType } from "../types";
import SetaraLogo from "./SetaraLogo";

interface LoginViewProps {
  onNavigate: (screen: ScreenType) => void;
  onLoginSuccess: (username: string) => void;
}

export default function LoginView({ onNavigate, onLoginSuccess }: LoginViewProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) {
      setError("Masukkan Username Anda");
      return;
    }
    // Bind success
    onLoginSuccess(username);
  };

  const handleGoogleLogin = () => {
    onLoginSuccess("Ahmad Ridwan (Google)");
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative min-h-[90vh] w-full max-w-md mx-auto overflow-hidden flex flex-col justify-between px-6 py-8 bg-cover bg-center rounded-2xl"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 40, 80, 0.75), rgba(0, 30, 60, 0.85)), url('https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=600')`,
      }}
    >
      {/* Back to welcome */}
      <button
        onClick={() => onNavigate(ScreenType.WELCOME)}
        className="absolute top-4 left-4 p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-all cursor-pointer backdrop-blur"
      >
        <ArrowLeft className="h-6 w-6" />
      </button>

      <div className="flex-1 flex flex-col items-center justify-center pt-8">
        {/* SeTaRa white logo card */}
        <div className="bg-white p-6 rounded-2xl shadow-xl flex flex-col items-center justify-center mb-8 max-w-[170px] aspect-square">
          <SetaraLogo size={80} showText={true} textColor="text-[#0e5fa3]" />
        </div>

        {/* Inputs */}
        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                setError("");
              }}
              className="w-full py-4 px-6 bg-white rounded-full text-gray-800 placeholder-gray-400 font-medium tracking-wide focus:outline-none focus:ring-2 focus:ring-[#006ca5] transition-all shadow-md"
            />
          </div>

          <div className="relative">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full py-4 px-6 bg-white rounded-full text-gray-800 placeholder-gray-400 font-medium tracking-wide focus:outline-none focus:ring-2 focus:ring-[#006ca5] transition-all shadow-md"
            />
          </div>

          {error && (
            <span className="text-red-300 text-sm font-semibold text-center block">
              {error}
            </span>
          )}

          {/* Login Button */}
          <button
            type="submit"
            className="w-[160px] mx-auto bg-[#006ca5] hover:bg-[#005c8f] text-white py-3.5 px-6 rounded-xl font-bold text-lg select-none shadow-lg cursor-pointer transition-all active:scale-95 text-center mt-2 flex items-center justify-center gap-2"
          >
            <LogIn className="h-5 w-5" />
            <span>Login</span>
          </button>
        </form>

        {/* Action Links */}
        <div className="w-full flex flex-col items-center gap-2 mt-4 text-white text-sm">
          <button
            onClick={() => alert("Fitur lupa password sedang disiapkan. Hubungi admin SeTaRa.")}
            className="hover:underline text-white/90 cursor-pointer text-xs"
          >
            Lupa Password
          </button>
          
          <div className="text-xs text-white/80">
            Belum Punya akun?{" "}
            <button
              onClick={() => onNavigate(ScreenType.REGISTER)}
              className="text-white hover:underline font-bold cursor-pointer"
            >
              Daftar
            </button>
          </div>

          {/* Option for Phone Login OTP */}
          <button
            onClick={() => onNavigate(ScreenType.PHONE_LOGIN)}
            className="mt-2 flex items-center gap-2 text-[#43d5ea] hover:text-[#5ceffd] font-semibold text-xs py-1.5 px-3 rounded-full bg-white/10 cursor-pointer backdrop-blur-sm"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>Masuk dengan Nomor HP / OTP</span>
          </button>
        </div>
      </div>

      {/* Google Login Section */}
      <div className="mt-8 flex flex-col items-center gap-2">
        <span className="text-white/60 text-xs tracking-wider">atau login dengan</span>
        <button
          onClick={handleGoogleLogin}
          className="bg-white text-gray-800 font-semibold py-3 px-8 rounded-full flex items-center justify-center gap-2.5 shadow-md hover:bg-slate-50 transition-all cursor-pointer active:scale-95 w-full max-w-[240px]"
        >
          {/* Authentic Google G Icon */}
          <svg className="h-5 w-5" viewBox="0 0 24 24">
            <path
              fill="#EA4335"
              d="M12 5.04c1.64 0 3.12.56 4.28 1.67l3.2-3.2C17.52 1.58 14.93 1 12 1 7.35 1 3.4 3.65 1.58 7.5l3.74 2.9C6.2 7.37 8.87 5.04 12 5.04z"
            />
            <path
              fill="#4285F4"
              d="M23.49 12.27c0-.81-.07-1.59-.2-2.34H12v4.44h6.44c-.28 1.47-1.11 2.72-2.36 3.56l3.66 2.84c2.14-1.97 3.75-4.87 3.75-8.5z"
            />
            <path
              fill="#FBBC05"
              d="M5.32 14.5c-.24-.71-.38-1.47-.38-2.25s.14-1.54.38-2.25L1.58 7.1C.57 9.08 0 11.3 0 12.25s.57 3.17 1.58 5.15l3.74-2.9z"
            />
            <path
              fill="#34A853"
              d="M12 23c3.24 0 5.97-1.07 7.96-2.91l-3.66-2.84c-1.1.74-2.52 1.18-4.3 1.18-3.13 0-5.8-2.33-6.75-5.46L1.51 15.15C3.33 19.35 7.28 22 12 23z"
            />
          </svg>
          <span className="text-sm font-bold tracking-wide">Google</span>
        </button>
      </div>
    </motion.div>
  );
}
