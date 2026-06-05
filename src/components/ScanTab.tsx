import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Menu, 
  Bell, 
  Camera, 
  Sparkles, 
  Upload, 
  Lightbulb, 
  Volume2, 
  Check, 
  VolumeX, 
  Eye, 
  RefreshCw,
  Compass
} from "lucide-react";
import SetaraLogo from "./SetaraLogo";

interface ScanResult {
  objectName: string;
  category: string;
  confidence: number;
  audioText: string;
  tactileGuidance: string;
}

interface ScanTabProps {
  voiceSynthesisEnabled: boolean;
  onSpeak: (text: string) => void;
}

export default function ScanTab({ voiceSynthesisEnabled, onSpeak }: ScanTabProps) {
  // Mock presets to match standard images and assist offline
  const presets: { [key: string]: ScanResult & { imgUrl: string } } = {
    soccer: {
      objectName: "Bola Sepak (Soccer)",
      category: "Olahraga / Edukasi Motorik",
      confidence: 98,
      audioText: "Ini adalah bola sepak bercorak heksagonal hitam dan putih yang diletakkan di atas rumput hijau lapangan sekolah.",
      tactileGuidance: "Bentuk bulat bola teraba kencang terbuat dari lapisan poliuretan elastis dengan pola jalinan jahitan teraba menonjol.",
      imgUrl: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=600"
    },
    book: {
      objectName: "Buku Pelajaran Inklusif",
      category: "Peralatan Belajar",
      confidence: 96,
      audioText: "Ini adalah buku pelajaran bersampul tebal dengan gambar peta dunia timbul di bagian tengahnya.",
      tactileGuidance: "Kertas jilid tebal, tekstur kesat pada kertas, dengan tumpuan benang rajut menonjol di sebelah kiri.",
      imgUrl: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=600"
    },
    glasses: {
      objectName: "Kacamata Baca Cerdas",
      category: "Alat Bantu Penunjang",
      confidence: 94,
      audioText: "Ini adalah kacamata dengan bingkai hitam tebal dan lensa anti-silau khusus untuk penderita low vision atau silindris.",
      tactileGuidance: "Bingkai terasa halus dingin terbuat dari asetat, gagang penyangga telinga karet lentur di kedua sisinya.",
      imgUrl: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=600"
    }
  };

  const [activeItem, setActiveItem] = useState<string | null>("soccer");
  const [analyzing, setAnalyzing] = useState(false);
  const [uploadedBase64, setUploadedBase64] = useState<string | null>(null);
  const [customResult, setCustomResult] = useState<ScanResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Get active result data
  const currentResult: ScanResult | null = uploadedBase64 
    ? customResult 
    : activeItem 
      ? presets[activeItem] 
      : null;

  const currentImage: string = uploadedBase64 
    ? uploadedBase64 
    : activeItem 
      ? presets[activeItem].imgUrl 
      : "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=600";

  // Simulate scanning of presets
  const handleSelectPreset = (key: string) => {
    setUploadedBase64(null);
    setCustomResult(null);
    setActiveItem(key);
    setAnalyzing(true);
    onSpeak("Menyelaraskan kamera SeTaRa...");
    
    setTimeout(() => {
      setAnalyzing(false);
      onSpeak(`Terdeteksi ${presets[key].objectName}. ${presets[key].audioText}`);
    }, 1800);
  };

  // Upload and Call Gemini Server-side Vision API
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    onSpeak("Membaca berkas gambar...");
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64String = reader.result as string;
      setUploadedBase64(base64String);
      setCustomResult(null);
      setActiveItem(null);
      setAnalyzing(true);

      // Speak loading
      onSpeak("SeTaRa Vision AI sedang menganalisis objek foto Anda melalui server...");

      try {
        const response = await fetch("/api/scan", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ base64Image: base64String })
        });

        const data = await response.json();
        if (response.ok && data.objectName) {
          setCustomResult(data);
          onSpeak(`Deteksi selesai. ${data.objectName} teridentifikasi. ${data.audioText}`);
        } else {
          throw new Error(data.error || "Gagal mengenali objek gambar");
        }
      } catch (err: any) {
        console.error(err);
        setCustomResult({
          objectName: "Objek Tidak Dikenal",
          category: "Error Integrasi",
          confidence: 0,
          audioText: "Maaf, SeTaRa AI kesulitan mengenali objek ini. Mohon pastikan foto di ruangan terang.",
          tactileGuidance: "Tidak dapat menyusun instruksi rabaan karena foto buram atau koneksi bermasalah."
        });
        onSpeak("Maaf, SeTaRa AI gagal mengenali objek tersebut.");
      } finally {
        setAnalyzing(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const triggerUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden w-full pb-20 bg-slate-900 text-white font-sans">
      
      {/* Header Bar */}
      <div className="bg-[#002f4a] py-4 px-5 shrink-0 flex items-center justify-between border-b border-white/5 shadow-md">
        <div className="flex items-center gap-3">
          <Menu className="h-5 w-5 text-white/80 cursor-pointer" />
          <span className="font-extrabold text-sm tracking-wide uppercase">Pendeteksi Objek</span>
        </div>

        <div className="flex items-center gap-2">
          {/* Notification bell */}
          <div className="relative">
            <Bell className="h-5 w-5 text-white/80 cursor-pointer" />
            <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
          </div>

          {/* Minimal Setara badge */}
          <div className="flex items-center gap-1 bg-white/10 py-1 px-2.5 rounded-full backdrop-blur-sm text-xs font-bold font-sans">
            <span className="h-2 w-2 rounded-full bg-teal-400"></span>
            SeTaRa
          </div>
        </div>
      </div>

      {/* Main View Area (Image backdrop with scanner glow laser effects) */}
      <div className="flex-1 relative overflow-hidden bg-black flex items-center justify-center">
        {/* Backdrop Photo of scanned item */}
        <img 
          src={currentImage} 
          alt="Scan target preview" 
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-all opacity-80"
        />

        {/* Framing Overlay Viewfinder */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none p-10">
          <div className="w-64 h-64 border-2 border-dashed border-teal-400/70 rounded-3xl relative flex flex-col justify-between">
            {/* Corner bracket decorations */}
            <div className="absolute -top-1 -left-1 w-6 h-6 border-t-4 border-l-4 border-teal-400 rounded-tl-xl"></div>
            <div className="absolute -top-1 -right-1 w-6 h-6 border-t-4 border-r-4 border-teal-400 rounded-tr-xl"></div>
            <div className="absolute -bottom-1 -left-1 w-6 h-6 border-b-4 border-l-4 border-teal-400 rounded-bl-xl"></div>
            <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-4 border-r-4 border-teal-400 rounded-br-xl"></div>

            {/* Laser Line Scan effect */}
            {analyzing && (
              <motion.div 
                initial={{ top: "0%" }}
                animate={{ top: "100%" }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                className="absolute left-0 right-0 h-1 bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,1)]"
              />
            )}
          </div>
        </div>

        {/* Dynamic Glow Bottom Source (just like in screenshot) */}
        {!analyzing && (
          <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-cyan-400/25 to-transparent pointer-events-none"></div>
        )}

        {/* Scanning status banner */}
        <div className="absolute top-4 left-4 right-4 bg-black/60 backdrop-blur-md py-2.5 px-4 rounded-xl border border-white/10 text-xs text-teal-300 font-extrabold flex items-center justify-between">
          <span className="flex items-center gap-2">
            <Camera className={`h-4.5 w-4.5 ${analyzing ? "animate-spin text-cyan-400" : ""}`} />
            {analyzing ? "SEDANG MEMINDAI DIGITAL..." : "STATUS KAMERA SIAP MEMINDAI"}
          </span>
          <span className="font-mono text-[9.5px]">24 FPS</span>
        </div>
      </div>

      {/* Upload & Preset Options Menu Tray */}
      <div className="bg-[#002133] shrink-0 border-t border-white/5 py-4 px-5 flex flex-col gap-4">
        
        {/* Preset quick buttons and Upload Button */}
        <div className="flex items-center gap-2 w-full overflow-x-auto pb-1.5 scrollbar-thin">
          <input 
            type="file" 
            accept="image/*" 
            ref={fileInputRef} 
            onChange={handleImageUpload} 
            className="hidden" 
          />
          
          <button 
            onClick={triggerUploadClick}
            className="bg-[#006ca5] hover:bg-[#005a8b] text-white py-2 px-3.5 rounded-xl text-xs font-bold shrink-0 flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer"
          >
            <Upload className="h-4 w-4" />
            <span>Foto Bebas</span>
          </button>

          <span className="text-white/20 text-xs shrink-0">|</span>

          {Object.keys(presets).map((key) => (
            <button
              key={key}
              onClick={() => handleSelectPreset(key)}
              className={`py-2 px-4 rounded-xl text-xs font-extrabold transition-all shrink-0 cursor-pointer ${activeItem === key && !uploadedBase64 ? "bg-teal-500 text-white shadow-md shadow-teal-500/10" : "bg-white/10 text-white/80 hover:bg-white/15"}`}
            >
              {key === "soccer" ? "Bola Sepak" : key === "book" ? "Buku Quran" : "Kacamata"}
            </button>
          ))}
        </div>

        {/* Scan Details Pane */}
        {currentResult && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/5 border border-white/10 p-4 rounded-2xl flex flex-col gap-3 backdrop-blur"
          >
            {/* Name, Category, Confidence badge */}
            <div className="flex justify-between items-start border-b border-white/5 pb-2">
              <div>
                <h4 className="font-black text-sm text-teal-300 uppercase tracking-wide">
                  {currentResult.objectName}
                </h4>
                <p className="text-[10px] text-white/60 font-semibold mt-0.5">
                  Kategori: {currentResult.category}
                </p>
              </div>
              <span className="bg-teal-500/20 text-teal-300 font-extrabold text-[10px] py-1 px-2.5 rounded-md border border-teal-500/30">
                {currentResult.confidence}% Cocok
              </span>
            </div>

            {/* Audio narration */}
            <div className="flex gap-2.5 items-start">
              <div className="bg-emerald-500/10 text-emerald-400 p-2 rounded-lg shrink-0 mt-0.5">
                <Volume2 className="h-4 w-4" />
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-widest text-[#43d5ea] font-extrabold block">AUDIO DESKRIPSI (TUNANETRA)</span>
                <p className="text-xs text-white/95 font-medium mt-1 leading-snug">
                  {currentResult.audioText}
                </p>
              </div>
            </div>

            {/* Tactile guidance description */}
            <div className="flex gap-2.5 items-start bg-white/5 p-3 rounded-xl">
              <div className="bg-amber-500/10 text-amber-300 p-2 rounded-lg shrink-0 mt-0.5">
                <Compass className="h-4 w-4" />
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-widest text-amber-300 font-extrabold block">PETUNJUK DETEKSI SENTUHAN</span>
                <p className="text-[11px] text-white/80 font-medium mt-1 leading-snug">
                  {currentResult.tactileGuidance}
                </p>
              </div>
            </div>

            {/* Quick voice synthesis replay controls */}
            <div className="flex justify-end pt-1">
              <button
                onClick={() => onSpeak(`${currentResult.objectName}. ${currentResult.audioText}. Petunjuk rabaan: ${currentResult.tactileGuidance}`)}
                className="text-xs text-cyan-300 flex items-center gap-1 bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-full font-bold transition-all cursor-pointer"
              >
                <Volume2 className="h-3.5 w-3.5 animate-pulse" />
                <span>Bacakan Ulang</span>
              </button>
            </div>
          </motion.div>
        )}

      </div>

    </div>
  );
}
