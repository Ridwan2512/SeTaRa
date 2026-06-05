import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Bell, 
  Gamepad2, 
  BookOpen, 
  Tv, 
  TrendingUp, 
  AlertTriangle, 
  Volume2, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  VolumeX, 
  CheckCircle,
  Clock,
  Heart
} from "lucide-react";
import { 
  ResponsiveContainer, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  AreaChart, 
  Area 
} from "recharts";

interface HomeTabProps {
  userName: string;
  onSelectTab: (tab: any) => void;
  voiceSynthesisEnabled: boolean;
  onSpeak: (text: string) => void;
}

export default function HomeTab({ userName, onSelectTab, voiceSynthesisEnabled, onSpeak }: HomeTabProps) {
  // Carousel State
  const [activeSlide, setActiveSlide] = useState(0);
  const slides = [
    {
      id: 1,
      tag: "Bahasa Isyarat",
      title: "Belajar Bahasa Isyarat Interaktif",
      description: "Belajar komunikasi isyarat visual dengan umpan balik sensorik.",
      image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: 2,
      tag: "Audio Deskripsi",
      title: "Membaca Bersama Audio Pendamping",
      description: "Lebih dari 1000 buku pelajaran dengan audio pembaca alami.",
      image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: 3,
      tag: "Cognitive Play",
      title: "Melatih Kognitif Lewat Game",
      description: "Bermain sambil mengasah kecakapan motorik dan memori.",
      image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=600"
    },
  ];

  // Auto slide carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  // Modal State
  const [activeModal, setActiveModal] = useState<string | null>(null);

  // 1. GAME: Sensor Memory Game State
  const initialCards = [
    { id: 1, name: "A", detail: "Al-Quran", matched: false },
    { id: 2, name: "B", detail: "Buku", matched: false },
    { id: 3, name: "C", detail: "Cerdas", matched: false },
    { id: 4, name: "A", detail: "Al-Quran", matched: false },
    { id: 5, name: "B", detail: "Buku", matched: false },
    { id: 6, name: "C", detail: "Cerdas", matched: false },
  ];
  const [cards, setCards] = useState(initialCards);
  const [selectedCards, setSelectedCards] = useState<number[]>([]);
  const [gameScore, setGameScore] = useState(0);

  const handleCardClick = (index: number) => {
    if (selectedCards.length >= 2 || cards[index].matched || selectedCards.includes(index)) return;
    
    // Speak letter
    onSpeak(`Huruf ${cards[index].name} untuk ${cards[index].detail}`);
    
    const newSelected = [...selectedCards, index];
    setSelectedCards(newSelected);

    if (newSelected.length === 2) {
      const first = cards[newSelected[0]];
      const second = cards[newSelected[1]];

      if (first.name === second.name) {
        // Matched
        setTimeout(() => {
          setCards(prev => prev.map((c, i) => (i === newSelected[0] || i === newSelected[1]) ? { ...c, matched: true } : c));
          setSelectedCards([]);
          setGameScore(s => s + 20);
          onSpeak(`Bagus! Pasangan ${first.name} berhasil dicocokkan.`);
        }, 600);
      } else {
        // Reset
        setTimeout(() => {
          setSelectedCards([]);
        }, 1200);
      }
    }
  };

  const resetGame = () => {
    setCards(initialCards.sort(() => Math.random() - 0.5));
    setSelectedCards([]);
    setGameScore(0);
    onSpeak("Permainan dimulai ulang. Silakan pilih kartu pelajaran.");
  };

  // 2. QURAN: Audio Quran State
  const verses = [
    { num: "96:1", ar: "ٱقْرَأْ بِٱسْمِ رَبِّكَ ٱلَّذِى خَلَقَ", tr: "Iqra' bismi Rabbika-lladzi khalaq", id: "Bacalah dengan (menyebut) nama Tuhanmu yang menciptakan." },
    { num: "96:2", ar: "خَلَقَ ٱلْإِنسَٰنَ مِنْ عَلَقٍ", tr: "Khalaqal-insaana min 'alaq", id: "Dia telah menciptakan manusia dari segumpal darah." },
    { num: "96:3", ar: "ٱقْرَأْ وَرَبُّكَ ٱلْأَكْرَمُ", tr: "Iqra' wa Rabbukal-Akram", id: "Bacalah, dan Tuhanmulah Yang Mahamulia." },
    { num: "96:4", ar: "ٱلَّذِى عَلَّمَ بِٱلْقَلَمِ", tr: "Alladzii 'allama bil-qalam", id: "Yang mengajar (manusia) dengan perantaraan qalam (pena)." },
  ];
  const [activeVerseIdx, setActiveVerseIdx] = useState<number | null>(null);

  const playVerse = (idx: number) => {
    setActiveVerseIdx(idx);
    const audioContent = `${verses[idx].tr}. Terjemahannya: ${verses[idx].id}`;
    onSpeak(audioContent);
  };

  // 3. PROGRESS Chart Data
  const progressData = [
    { day: "Sen", jam: 1.5, deteksi: 4 },
    { day: "Sel", jam: 2.2, deteksi: 6 },
    { day: "Rab", jam: 1.8, deteksi: 3 },
    { day: "Kam", jam: 3.0, deteksi: 9 },
    { day: "Jum", jam: 2.5, deteksi: 5 },
    { day: "Sab", jam: 4.1, deteksi: 12 },
    { day: "Min", jam: 3.5, deteksi: 8 },
  ];

  // 4. EMERGENCY Sound Alarm State
  const [sosActive, setSosActive] = useState(false);
  const triggerSos = () => {
    setSosActive(!sosActive);
    if (!sosActive) {
      onSpeak("PERINGATAN DARURAT DIKATIFKAN! Bantuan pendamping sedang dikirim ke lokasi Ahmad Ridwan.");
    } else {
      onSpeak("Keadaan darurat dihentikan.");
    }
  };

  const openServiceModal = (modalName: string) => {
    setActiveModal(modalName);
    onSpeak(`Membuka menu ${modalName.replace("_", " ")}`);
    if (modalName === "game") {
      setCards(initialCards.sort(() => Math.random() - 0.5));
    }
  };

  return (
    <div className="flex-1 overflow-y-auto w-full pb-20 font-sans tracking-wide">
      {/* Absolute Header background studies */}
      <div 
        className="h-32 bg-cover bg-center w-full opacity-35"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=600')` }}
      />

      {/* Main Blue User Header Banner */}
      <div className="-mt-16 mx-4 bg-[#146ea1] py-5 px-6 rounded-3xl text-white flex items-center justify-between shadow-lg relative z-10">
        <div className="flex items-center gap-4">
          {/* Circular avatar with high quality face illustration / photo */}
          <div className="h-14 w-14 rounded-full border-2 border-white overflow-hidden bg-slate-200">
            <img 
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150" 
              alt="Ahmad Ridwan Avatar" 
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight">{userName || "Ahmad Ridwan"}</span>
            <span className="text-white/80 font-semibold text-xs mt-0.5 flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-emerald-400 inline-block animate-pulse"></span>
              Selamat Datang di SeTaRa
            </span>
          </div>
        </div>

        {/* Action icons */}
        <div className="flex items-center gap-2">
          {voiceSynthesisEnabled && (
            <button 
              onClick={() => onSpeak(`Halo ${userName}, selamat datang kembali di SeTaRa.`)}
              className="p-2 hover:bg-white/10 rounded-full transition-all cursor-pointer"
            >
              <Volume2 className="h-5 w-5 stroke-[2.5]" />
            </button>
          )}
          
          <div className="relative">
            <button 
              onClick={() => alert("Tidak ada notifikasi baru saat ini.")}
              className="p-2 hover:bg-white/10 rounded-full transition-all relative cursor-pointer"
            >
              <Bell className="h-5 w-5 stroke-[2.5]" />
              <span className="absolute top-1.5 right-1.5 h-2.5 w-2.5 bg-red-500 rounded-full border-2 border-[#146ea1]"></span>
            </button>
          </div>
        </div>
      </div>

      {/* Carousel Section */}
      <div className="mt-6 px-4">
        <div className="relative h-44 rounded-2xl overflow-hidden shadow-md">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 bg-cover bg-center flex flex-col justify-end p-5"
              style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.75)), url('${slides[activeSlide].image}')` }}
            >
              <span className="bg-[#43b0ad] text-white text-[10px] font-extrabold uppercase py-1 px-2.5 rounded-md tracking-wider w-max mb-1.5">
                {slides[activeSlide].tag}
              </span>
              <h3 className="font-bold text-white text-base leading-tight max-w-sm tracking-tight">
                {slides[activeSlide].title}
              </h3>
              <p className="text-white/80 text-[11px] font-medium max-w-xs mt-0.5 truncate">
                {slides[activeSlide].description}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Dots Indicator */}
          <div className="absolute right-4 bottom-4 flex gap-1.5 z-10">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveSlide(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${idx === activeSlide ? "w-6 bg-[#43b0ad]" : "w-2 bg-white/60"}`}
              ></button>
            ))}
          </div>

          {/* Carousel Arrows */}
          <button 
            onClick={() => setActiveSlide(s => (s - 1 + slides.length) % slides.length)}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/30 p-1 rounded-full text-white hover:bg-black/50 cursor-pointer hidden md:flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button 
            onClick={() => setActiveSlide(s => (s + 1) % slides.length)}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/30 p-1 rounded-full text-white hover:bg-black/50 cursor-pointer hidden md:flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Grid Layanan SeTaRa Layout */}
      <div className="mt-8 px-4">
        <h2 className="text-[#0e5fa3] font-sans font-black text-lg mb-4 tracking-tight leading-none flex items-center gap-2">
          <Heart className="h-5 w-5 text-[#43b0ad] fill-[#43b0ad]" />
          Layanan SeTaRa
        </h2>

        <div className="grid grid-cols-3 gap-3">
          {/* Card 1: Game Pembelajaran */}
          <button 
            onClick={() => openServiceModal("game")}
            className="flex flex-col items-center bg-white p-3 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all group cursor-pointer"
          >
            <div className="bg-[#43h0ad]/10 text-[#43b0ad] p-3 rounded-xl group-hover:scale-105 transition-transform mb-2">
              <Gamepad2 className="h-6 w-6 stroke-[2.2]" />
            </div>
            <p className="text-[10px] font-black text-[#0f4b75] uppercase text-center leading-tight">
              Game Pembelajaran
            </p>
          </button>

          {/* Card 2: Al-Quran Istimewa */}
          <button 
            onClick={() => openServiceModal("quran")}
            className="flex flex-col items-center bg-white p-3 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all group cursor-pointer"
          >
            <div className="bg-amber-100 text-amber-700 p-3 rounded-xl group-hover:scale-105 transition-transform mb-2">
              <BookOpen className="h-6 w-6 stroke-[2.2]" />
            </div>
            <p className="text-[10px] font-black text-[#0f4b75] uppercase text-center leading-tight">
              AlQuran Istimewa
            </p>
          </button>

          {/* Card 3: Kelas Interaktif */}
          <button 
            onClick={() => openServiceModal("kelas")}
            className="flex flex-col items-center bg-white p-3 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all group cursor-pointer"
          >
            <div className="bg-blue-100 text-[#006ca5] p-3 rounded-xl group-hover:scale-105 transition-transform mb-2">
              <Tv className="h-6 w-6 stroke-[2.2]" />
            </div>
            <p className="text-[10px] font-black text-[#0f4b75] uppercase text-center leading-tight">
              Kelas Interaktif
            </p>
          </button>

          {/* Card 4: Progress Belajar */}
          <button 
            onClick={() => openServiceModal("progress")}
            className="flex flex-col items-center bg-white p-3 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all group cursor-pointer"
          >
            <div className="bg-emerald-100 text-emerald-700 p-3 rounded-xl group-hover:scale-105 transition-transform mb-2">
              <TrendingUp className="h-6 w-6 stroke-[2.2]" />
            </div>
            <p className="text-[10px] font-black text-[#0f4b75] uppercase text-center leading-tight col-span-3">
              Progress Belajar
            </p>
          </button>

          {/* Card 5: Akses Darurat & Bantuan */}
          <button 
            onClick={() => openServiceModal("emergency")}
            className="flex flex-col items-center justify-center bg-white p-3 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all group cursor-pointer col-span-2"
          >
            <div className="flex items-center gap-3 w-full justify-start pl-1">
              <div className="bg-rose-100 text-rose-600 p-2.5 rounded-xl group-hover:scale-105 transition-transform">
                <AlertTriangle className="h-5 w-5 stroke-[2.2]" />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-black text-rose-600 uppercase leading-none">
                  Akses Darurat
                </p>
                <p className="text-[9px] text-gray-500 font-semibold mt-0.5">
                  SOS Alarm & Pendampingan
                </p>
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Accessible MODAL Dialog Dialog Modals */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 text-gray-800"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[85vh]"
            >
              {/* Modal Header */}
              <div className="bg-[#006ca5] py-4 px-6 text-white flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {activeModal === "game" && <Gamepad2 className="h-5 w-5" />}
                  {activeModal === "quran" && <BookOpen className="h-5 w-5" />}
                  {activeModal === "kelas" && <Tv className="h-5 w-5" />}
                  {activeModal === "progress" && <TrendingUp className="h-5 w-5" />}
                  {activeModal === "emergency" && <AlertTriangle className="h-5 w-5" />}
                  <span className="font-bold text-sm uppercase tracking-wider">
                    {activeModal === "game" && "Game Sensory Memory"}
                    {activeModal === "quran" && "Al-Quran Audio Khusus"}
                    {activeModal === "kelas" && "Kelas Pelajaran Interaktif"}
                    {activeModal === "progress" && "Laporan Belajar Mingguan"}
                    {activeModal === "emergency" && "Akses Darurat SOS"}
                  </span>
                </div>
                <button 
                  onClick={() => setActiveModal(null)}
                  className="text-white hover:bg-white/10 p-1.5 rounded-full transition-all cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 overflow-y-auto flex-1 flex flex-col justify-between">
                
                {/* 1. GAME LAYOUT */}
                {activeModal === "game" && (
                  <div className="flex flex-col items-center">
                    <p className="text-xs text-gray-500 font-semibold text-center mb-4">
                      Cocokkan huruf braille dan abjad latih suara. Buka masing-masing kartu!
                    </p>
                    <div className="grid grid-cols-3 gap-3 w-full max-w-xs mb-6">
                      {cards.map((card, idx) => (
                        <button
                          key={card.id}
                          onClick={() => handleCardClick(idx)}
                          className={`h-20 rounded-2xl flex flex-col items-center justify-center font-bold relative transition-all duration-300 cursor-pointer shadow-sm active:scale-95 ${card.matched ? "bg-emerald-50 border-2 border-emerald-500 text-emerald-600" : selectedCards.includes(idx) ? "bg-[#43b0ad] text-white border-2 border-teal-500" : "bg-[#ebe6e6] text-transparent hover:bg-slate-200 border border-slate-300"}`}
                        >
                          <span className={`${card.matched || selectedCards.includes(idx) ? "opacity-100" : "opacity-0"} text-2xl transition-opacity font-extrabold`}>
                            {card.name}
                          </span>
                          <span className="text-[9px] mt-0.5 uppercase tracking-wide opacity-80 text-center font-bold px-1 truncate w-full">
                            {card.matched || selectedCards.includes(idx) ? card.detail : "?"}
                          </span>
                        </button>
                      ))}
                    </div>

                    <div className="w-full flex items-center justify-between border-t border-slate-100 pt-4 bg-slate-50 p-4 rounded-2xl">
                      <div>
                        <span className="text-[10px] text-gray-500 block">Skor Kamu</span>
                        <span className="text-xl font-bold font-mono text-gray-900">{gameScore} Poin</span>
                      </div>
                      <button 
                        onClick={resetGame}
                        className="bg-[#006ca5] text-white py-2 px-5 rounded-full font-bold text-xs hover:bg-[#005a8b] cursor-pointer"
                      >
                        Mulai Ulang
                      </button>
                    </div>
                  </div>
                )}

                {/* 2. QURAN LAYOUT */}
                {activeModal === "quran" && (
                  <div className="flex flex-col gap-4">
                    <p className="text-xs text-gray-500 font-semibold text-center leading-relaxed">
                      Al-Quran dengan transliterasi Indonesia terstandar dan pembaca suara deskriptif (Surat Al-Alaq 1-4).
                    </p>
                    
                    <div className="flex flex-col gap-3">
                      {verses.map((verse, idx) => (
                        <div 
                          key={verse.num}
                          onClick={() => playVerse(idx)}
                          className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col text-right hover:border-[#43b0ad] hover:bg-teal-50/20 ${activeVerseIdx === idx ? "bg-amber-50/50 border-amber-300 ring-2 ring-amber-100" : "bg-slate-50 border-slate-200"}`}
                        >
                          <span className="font-sans text-xs text-slate-400 font-bold mb-1 block">Verse {verse.num}</span>
                          <span className="text-xl font-bold text-slate-800 tracking-wide font-serif py-1">{verse.ar}</span>
                          <span className="text-slate-500 text-xs text-left italic font-semibold mt-2">{verse.tr}</span>
                          <span className="text-slate-700 text-xs text-left font-medium mt-1 leading-snug">{verse.id}</span>
                          
                          <div className="flex items-center gap-1.5 text-amber-700 justify-end mt-2 text-[10px] font-extrabold">
                            <Play className="h-3.5 w-3.5 fill-amber-700" />
                            <span>Putar Suara</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 3. KELAS LAYOUT */}
                {activeModal === "kelas" && (
                  <div className="flex flex-col gap-4">
                    <p className="text-xs text-gray-400 font-semibold mb-2 text-center">
                      Kelas inklusif aktif Anda hari ini. Sesi dirancang ramah audio screen-reader.
                    </p>

                    <div className="flex flex-col gap-3">
                      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex justify-between items-center hover:bg-slate-100 cursor-pointer">
                        <div>
                          <span className="bg-blue-100 text-blue-700 text-[9px] font-extrabold uppercase py-0.5 px-2 rounded-md">Bahasa Indonesia</span>
                          <h4 className="font-extrabold text-sm text-gray-900 mt-1">Ejaan dan Kata Kerja Braille</h4>
                          <span className="text-gray-500 text-[10px] flex items-center gap-1 mt-1 font-semibold">
                            <Clock className="h-3 w-3" /> Jam 10.00 (Fakrul)
                          </span>
                        </div>
                        <button className="bg-[#006ca5] text-white p-2.5 rounded-full"><Play className="h-4 w-4 fill-white" /></button>
                      </div>

                      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex justify-between items-center hover:bg-slate-100 cursor-pointer">
                        <div>
                          <span className="bg-violet-100 text-violet-700 text-[9px] font-extrabold uppercase py-0.5 px-2 rounded-md">Matematika Dasar</span>
                          <h4 className="font-extrabold text-sm text-gray-900 mt-1">Suku Kata Bilangan dan Aljabar</h4>
                          <span className="text-gray-500 text-[10px] flex items-center gap-1 mt-1 font-semibold">
                            <Clock className="h-3 w-3" /> Jam 13.00 (Ridwan)
                          </span>
                        </div>
                        <button className="bg-[#006ca5] text-white p-2.5 rounded-full"><Play className="h-4 w-4 fill-white" /></button>
                      </div>

                      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex justify-between items-center hover:bg-slate-100 cursor-pointer">
                        <div>
                          <span className="bg-emerald-100 text-emerald-700 text-[9px] font-extrabold uppercase py-0.5 px-2 rounded-md">Orientasi Mobilitas</span>
                          <h4 className="font-extrabold text-sm text-gray-900 mt-1">Membaca Koordinat Lapangan</h4>
                          <span className="text-gray-500 text-[10px] flex items-center gap-1 mt-1 font-semibold">
                            <Clock className="h-3 w-3" /> Jam 15.00 (Ali)
                          </span>
                        </div>
                        <button className="bg-[#006ca5] text-white p-2.5 rounded-full"><Play className="h-4 w-4 fill-white" /></button>
                      </div>
                    </div>
                  </div>
                )}

                {/* 4. PROGRESS LAYOUT */}
                {activeModal === "progress" && (
                  <div className="flex flex-col gap-4">
                    <p className="text-xs text-gray-500 font-semibold text-center mb-2 leading-relaxed">
                      Laporan aktivitas belajar interaktif, pengerjaan kuis, dan pemindaian objek di sekitar.
                    </p>

                    <div className="h-48 w-full border border-slate-100 rounded-3xl p-2 bg-slate-50/50">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={progressData}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
                          <XAxis dataKey="day" tickLine={false} style={{ fontSize: 10, fontWeight: 600, fill: '#64748b' }} />
                          <YAxis tickLine={false} style={{ fontSize: 10, fontWeight: 600, fill: '#64748b' }} />
                          <Tooltip />
                          <Area type="monotone" dataKey="jam" name="Jam Belajar" stroke="#006ca5" fillOpacity={0.2} fill="url(#colorJam)" strokeWidth={3} />
                          <defs>
                            <linearGradient id="colorJam" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#006ca5" stopOpacity={0.4}/>
                              <stop offset="95%" stopColor="#006ca5" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mt-2">
                      <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl text-center">
                        <span className="text-[10px] text-gray-500 block uppercase font-extrabold">Total Sesi Belajar</span>
                        <span className="text-2xl font-black text-slate-800">19.0 Jam</span>
                      </div>
                      <div className="bg-[#43b0ad]/10 border border-[#43b0ad]/20 p-4 rounded-2xl text-center">
                        <span className="text-[10px] text-teal-800 block uppercase font-extrabold">Scan Objek AI</span>
                        <span className="text-2xl font-black text-teal-900">47 Kali</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 5. EMERGENCY LAYOUT */}
                {activeModal === "emergency" && (
                  <div className="flex flex-col items-center">
                    <p className="text-xs text-gray-500 font-semibold text-center mb-6 max-w-xs leading-relaxed">
                      Tekan tombol SOS di bawah untuk mengirimkan sinyal peringatan suara & kordinat GPS darurat kepada guru pendamping terdekat.
                    </p>

                    <button
                      onClick={triggerSos}
                      className={`h-36 w-36 rounded-full flex flex-col items-center justify-center p-6 border-4 shadow-xl transition-all duration-300 cursor-pointer active:scale-95 ${sosActive ? "bg-red-600 border-red-300 text-white animate-pulse" : "bg-rose-50 border-rose-300 text-rose-600 hover:bg-rose-100"}`}
                    >
                      <AlertTriangle className={`h-12 w-12 mb-1.5 ${sosActive ? "text-white" : "text-rose-600"}`} />
                      <span className="text-xl font-black uppercase tracking-wider leading-none">
                        {sosActive ? "AKTIF" : "SOS"}
                      </span>
                      <span className="text-[9px] mt-1 font-bold">
                        {sosActive ? "Tekan Untuk Matikan" : "Hubungi Wali"}
                      </span>
                    </button>

                    <div className="w-full text-center mt-6 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                      <span className="text-[10px] text-gray-500 font-extrabold uppercase block mb-1">Status Sinyal Bantuan</span>
                      <span className={`text-xs font-extrabold flex items-center justify-center gap-1.5 ${sosActive ? "text-red-500" : "text-emerald-600"}`}>
                        <span className={`h-2.5 w-2.5 rounded-full inline-block ${sosActive ? "bg-red-500 animate-ping" : "bg-emerald-500"}`}></span>
                        {sosActive ? "Panggilan Darurat Dikirimkan..." : "Standby (Aman)"}
                      </span>
                    </div>
                  </div>
                )}

                <div className="mt-6 flex justify-end">
                  <button
                    onClick={() => setActiveModal(null)}
                    className="w-full bg-slate-100 text-gray-700 py-3 rounded-xl font-bold hover:bg-slate-200 cursor-pointer transition-all"
                  >
                    Tutup Menu
                  </button>
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
