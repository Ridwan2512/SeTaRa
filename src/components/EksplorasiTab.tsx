import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Volume2, VolumeX, Sparkles, Smile, Mic, Camera, Plus, CornerDownLeft } from "lucide-react";

interface Message {
  role: "user" | "model";
  text: string;
}

interface EksplorasiTabProps {
  userName: string;
  voiceSynthesisEnabled: boolean;
  onSpeak: (text: string) => void;
  onMute: () => void;
}

export default function EksplorasiTab({ userName, voiceSynthesisEnabled, onSpeak, onMute }: EksplorasiTabProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      text: `Selamat datang di SeTaRa Eksplorasi, ${userName || "Ahmad Ridwan"}! Saya asisten pintar inklusif pendamping belajarmu. Ada materi pelajaran yang membingungkan atau yang ingin kamu tanyakan hari ini?`
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Suggestions bubbles from the Indonesian interface mockup
  const suggestions = [
    "Bagaimana belajar efektif untuk tunanetra?",
    "Bagaimana meningkatkan fokus belajar?",
    "Apa itu pendidikan inklusif?",
    "Saya butuh rekomendasi alat bantu",
    "Bagaimana teknik membaca cepat braille?",
    "Saya butuh saran belajar mandiri"
  ];

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMessage: Message = { role: "user", text: textToSend };
    setMessages(prev => [...prev, userMessage]);
    setInputText("");
    setLoading(true);

    try {
      // Build history payload for server API
      // Exclude greeting
      const historyPayload = messages.slice(1).map(msg => ({
        role: msg.role,
        parts: [{ text: msg.text }]
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: textToSend,
          history: historyPayload
        })
      });

      const data = await res.json();
      if (res.ok && data.text) {
        const botMessage: Message = { role: "model", text: data.text };
        setMessages(prev => [...prev, botMessage]);
        
        // Speak response
        onSpeak(data.text);
      } else {
        throw new Error(data.error || "Gagal mendapatkan respon AI.");
      }
    } catch (err: any) {
      console.error(err);
      const errorMessage: Message = {
        role: "model",
        text: `Maaf, koneksi SeTaRa AI sedang terganggu. Kami menyarankan untuk mencoba beberapa saat lagi. Kesalahan: ${err.message}`
      };
      setMessages(prev => [...prev, errorMessage]);
      onSpeak("Terjadi gangguan koneksi pada asisten pintar SeTaRa.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden w-full pb-20 bg-[#f8fafc] font-sans">
      
      {/* Bot Header Welcome */}
      <div className="bg-[#146ea1] py-5 px-6 shrink-0 text-white flex flex-col items-center justify-center relative rounded-b-3xl shadow-md">
        
        {/* Robot Circle Avatar with Crescent Stars Hat visual elements */}
        <div className="relative h-20 w-20 rounded-full border-4 border-teal-400 bg-white shadow-md flex items-center justify-center overflow-hidden mb-2">
          {/* Animated cute robot Face */}
          <div className="absolute inset-0 bg-[#e0f2fe] flex flex-col items-center justify-center p-2">
            {/* Robot ears wires */}
            <div className="flex gap-4 mb-1">
              <span className="h-5 w-1 bg-teal-500 rounded-full animate-pulse"></span>
              <span className="h-5 w-1 bg-teal-500 rounded-full animate-pulse"></span>
            </div>
            {/* Sleeping crescent eyes */}
            <div className="flex gap-4 items-center">
              <span className="w-4 h-2.5 border-b-[3px] border-slate-800 rounded-b-full"></span>
              <span className="w-4 h-2.5 border-b-[3px] border-slate-800 rounded-b-full"></span>
            </div>
            {/* Cute rosy cheeks & smile */}
            <div className="w-4 h-1 bg-amber-400 rounded-full mt-1"></div>
            <div className="h-1 w-2.5 bg-slate-800 rounded-full mt-1.5"></div>
          </div>

          {/* Yellow moon hat decor floating top corner */}
          <div className="absolute -top-1 -right-1 h-7 w-7 bg-amber-400 rounded-full flex items-center justify-center shadow-sm">
            <span className="text-[9px] font-bold text-slate-900 leading-none">AI</span>
          </div>
        </div>

        <h3 className="font-extrabold text-white text-base tracking-tight leading-none uppercase">
          Selamat Siang, Ridwan
        </h3>
        <p className="text-white/80 font-bold text-[10px] mt-1.5 uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full flex items-center gap-1.5">
          <Sparkles className="h-3 w-3 text-amber-300 fill-amber-300" />
          SeTaRa AI Chat Online
        </p>
      </div>

      {/* Chat Messages Body Container */}
      <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-4">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex flex-col max-w-[85%] ${msg.role === "user" ? "self-end items-end" : "self-start items-start"}`}
          >
            {/* Sender Label */}
            <span className="text-[10px] text-gray-400 font-bold mb-1 px-1.5 uppercase tracking-wider">
              {msg.role === "user" ? "Kamu (Siswa)" : "SeTaRa AI Asisten"}
            </span>

            {/* Bubble */}
            <div
              className={`py-3.5 px-5 rounded-3xl text-sm font-semibold leading-relaxed shadow-sm tracking-wide ${msg.role === "user" ? "bg-[#006ca5] text-white rounded-tr-sm" : "bg-white text-slate-800 border border-slate-100 rounded-tl-sm"}`}
            >
              <p className="whitespace-pre-wrap">{msg.text}</p>
              
              {/* Optional speech trigger icon */}
              {msg.role === "model" && (
                <div className="flex justify-end mt-2 mt-1 px-1 pt-1 border-t border-slate-50">
                  <button 
                    onClick={() => onSpeak(msg.text)}
                    className="p-1 hover:bg-slate-100 rounded-full text-teal-600 transition-all cursor-pointer"
                    title="Bicarakan ulasan ini out loud"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Loading Indicator */}
        {loading && (
          <div className="self-start flex flex-col items-start max-w-[85%]">
            <span className="text-[10px] text-gray-400 font-bold mb-1 px-2">SeTaRa AI Asisten</span>
            <div className="bg-white text-slate-500 py-3 px-5 rounded-3xl border border-slate-100 rounded-tl-sm flex items-center gap-2">
              <span className="h-2 w-2 bg-slate-400 rounded-full animate-bounce"></span>
              <span className="h-2 w-2 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span className="h-2 w-2 bg-[#43b0ad] rounded-full animate-bounce [animation-delay:0.4s]"></span>
              <span className="text-xs font-semibold">Sedang merumuskan materi...</span>
            </div>
          </div>
        )}

        {/* Suggestions list for easy tap */}
        {messages.length === 1 && (
          <div className="mt-4 flex flex-col gap-2 shrink-0">
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest pl-1">Rekomendasi topik bantuan:</span>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(suggestion)}
                  className="bg-white hover:bg-teal-50 border border-slate-200 text-slate-700 hover:border-[#43b0ad] py-2 px-4 rounded-full text-xs font-semibold cursor-pointer text-left transition-all shadow-sm active:scale-95"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}

        <div ref={scrollRef} />
      </div>

      {/* Input keyboard controls */}
      <div className="bg-white px-4 py-3 border-t border-slate-100 shrink-0 flex items-center gap-3">
        {/* Plus feature menu button */}
        <button 
          onClick={() => alert("Lampiran berkas atau gambar dalam pengembangan.")}
          className="bg-[#ebe6e6] hover:bg-slate-200 p-3 rounded-full text-slate-600 cursor-pointer transition-all active:scale-95"
        >
          <Plus className="h-5 w-5" />
        </button>

        {/* Text Area Input */}
        <div className="flex-1 bg-[#ebe6e6] rounded-full px-5 py-2.5 flex items-center gap-2">
          <input
            type="text"
            placeholder="Ketik pesan..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSendMessage(inputText)}
            className="flex-1 bg-transparent text-gray-800 placeholder-gray-500 font-bold text-sm focus:outline-none"
          />
          
          {/* Camera/Mic mock buttons */}
          <button 
            type="button" 
            onClick={() => alert("Fitur input kamera dalam pengerjaan.")}
            className="text-gray-500 hover:text-gray-800 p-1 cursor-pointer"
          >
            <Camera className="h-4.5 w-4.5" />
          </button>
          <button 
            type="button" 
            onClick={() => {
              // Speech Recognition simulation
              setInputText("Bagaimana cara belajar efektif?");
              onSpeak("Mendengarkan suara Anda. Fitur pendeteksi ucapan diaktifkan.");
            }}
            className="text-gray-500 hover:text-[#006ca5] p-1 cursor-pointer"
          >
            <Mic className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Send button */}
        <button
          onClick={() => handleSendMessage(inputText)}
          className="bg-[#006ca5] hover:bg-[#005a8b] text-white p-3.5 rounded-full shadow-md cursor-pointer transition-all active:scale-95"
        >
          <Send className="h-4.5 w-4.5 stroke-[2.5]" />
        </button>
      </div>

    </div>
  );
}
