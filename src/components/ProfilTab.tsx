import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  User, 
  Lock, 
  History, 
  TrendingUp, 
  BookOpen, 
  ShieldAlert, 
  HelpCircle, 
  Bell, 
  ArrowLeft,
  Volume2,
  VolumeX,
  Sparkles,
  ToggleLeft,
  ToggleRight,
  ChevronRight,
  Book,
  FileText,
  MessageCircle,
  X,
  Type
} from "lucide-react";

interface ProfilTabProps {
  userName: string;
  onLogout: () => void;
  voiceSynthesisEnabled: boolean;
  onToggleVoice: (val: boolean) => void;
  highContrastEnabled: boolean;
  onToggleContrast: (val: boolean) => void;
  fontSizeLarge: boolean;
  onToggleFontSize: (val: boolean) => void;
}

export default function ProfilTab({
  userName,
  onLogout,
  voiceSynthesisEnabled,
  onToggleVoice,
  highContrastEnabled,
  onToggleContrast,
  fontSizeLarge,
  onToggleFontSize,
}: ProfilTabProps) {
  
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const advantages = [
    "Akses Kesetaraan Belajar: Menghapus batasan fisik dan mental siswa disabilitas Indonesia.",
    "Suara & Taktil AI: Deskripsi audio sensorik yang membantu pemahaman tunanetra.",
    "Kelas & Diskusi Inklusif: Berjejaring dengan tentor hebat berfasilitas ramah disabilitas.",
    "Akses Cepat SOS: Panggilan darurat GPS langsung ke wali murid pendamping."
  ];

  const guides = [
    "1. Untuk bertanya topik apa saja, masuklah ke tab 'Eksplorasi'. Ketik atau klik gelembung rekomendasi mading.",
    "2. Untuk mendeteksi barang/buku, masuklah ke 'SCAN', tunjuk kamera atau laci upload berkas, dapatkan info rabaan.",
    "3. Saling berdiskusi antar pelajar disabilitas Indonesia terdapat di mading 'Diskusi'.",
    "4. Untuk mengaktifkan mode pembaca suara otomatis, hidupkan 'Suara Pembicara' di halaman Profil ini."
  ];

  const handleOpenModal = (name: string, label: string) => {
    setActiveModal(name);
    if (voiceSynthesisEnabled) {
      onSpeak(`Membuka menu ${label}`);
    }
  };

  const onSpeak = (text: string) => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "id-ID";
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="flex-1 overflow-y-auto w-full pb-24 bg-[#f8fafc] font-sans">
      
      {/* Profil Header Card */}
      <div 
        className="h-44 bg-cover bg-center w-full flex flex-col justify-end relative rounded-b-[35px] overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 47, 74, 0.45), rgba(0, 47, 74, 0.85)), url('https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=600')`
        }}
      >
        {/* Top bar icons */}
        <div className="absolute top-4 left-4 right-4 flex justify-between items-center text-white z-10">
          <span className="text-xs bg-white/20 py-1 px-3 rounded-full backdrop-blur font-bold uppercase tracking-widest">
            SeTaRa Profil
          </span>
          <button 
            onClick={() => alert("Tidak ada pemberitahuan baru.")}
            className="p-1.5 hover:bg-white/10 rounded-full cursor-pointer relative"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
          </button>
        </div>

        {/* User identification */}
        <div className="p-6 flex items-center gap-4 relative z-10 text-white">
          <div className="h-16 w-16 rounded-full border-2 border-teal-300 overflow-hidden bg-slate-200">
            <img 
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150" 
              alt="Ahmad Ridwan portrait" 
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <h3 className="font-extrabold text-lg tracking-tight leading-none">
              {userName || "Ahmad Ridwan"}
            </h3>
            <span className="text-teal-300 font-bold text-[11px] uppercase tracking-widest block mt-1.5">
              Mahasiswa / Pelajar
            </span>
          </div>
        </div>
      </div>

      {/* 0. ACCESSIBILITY TOGGLES (EXCLUSIVE STYLING FOR INCLUSIVE QUALITY) */}
      <div className="mt-6 px-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col gap-4">
          <h4 className="text-[10px] font-black tracking-widest text-[#0c4a6e] uppercase flex items-center gap-1">
            <Sparkles className="h-3.5 w-3.5 text-teal-500 fill-teal-500" />
            Fitur Aksesibilitas (Inklusif)
          </h4>

          {/* Voice toggle */}
          <div className="flex items-center justify-between border-b border-slate-50 pb-3">
            <div className="flex items-center gap-3">
              <div className="bg-teal-50 text-teal-600 p-2.5 rounded-xl">
                {voiceSynthesisEnabled ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
              </div>
              <div>
                <span className="text-xs font-bold text-gray-800 block">Ulasan Suara Deskriptif</span>
                <span className="text-[9.5px] text-gray-400 font-semibold block mt-0.5">Membacakan tombol & deteksi scanning out loud</span>
              </div>
            </div>
            <button 
              onClick={() => {
                onToggleVoice(!voiceSynthesisEnabled);
                onSpeak(!voiceSynthesisEnabled ? "Suara pembaca otomatis diaktifkan." : "Suara pembaca dimatikan.");
              }}
              className="text-[#006ca5] hover:scale-105 transition-transform"
            >
              {voiceSynthesisEnabled ? (
                <ToggleRight className="h-10 w-10 text-teal-500 fill-teal-100" />
              ) : (
                <ToggleLeft className="h-10 w-10 text-gray-300" />
              )}
            </button>
          </div>

          {/* Large font toggle */}
          <div className="flex items-center justify-between border-b border-slate-50 pb-3">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-50 text-[#006ca5] p-2.5 rounded-xl">
                <Type className="h-5 w-5" />
              </div>
              <div>
                <span className="text-xs font-bold text-gray-800 block">Ukuran Huruf Ekstra</span>
                <span className="text-[9.5px] text-gray-400 font-semibold block mt-0.5">Mempermudah pembacaan bagi rabun dekat</span>
              </div>
            </div>
            <button 
              onClick={() => {
                onToggleFontSize(!fontSizeLarge);
                onSpeak("Ukuran huruf ekstra diselaraskan.");
              }}
              className="text-[#006ca5] hover:scale-105 transition-transform animate-none"
            >
              {fontSizeLarge ? (
                <ToggleRight className="h-10 w-10 text-teal-500 fill-teal-100" />
              ) : (
                <ToggleLeft className="h-10 w-10 text-gray-300" />
              )}
            </button>
          </div>

          {/* Contrast mode */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-slate-100 text-slate-800 p-2.5 rounded-xl">
                <ShieldAlert className="h-5 w-5" />
              </div>
              <div>
                <span className="text-xs font-bold text-gray-800 block">Mode Ramah Warna</span>
                <span className="text-[9.5px] text-gray-400 font-semibold block mt-0.5">Membantu penderita buta warna parsial</span>
              </div>
            </div>
            <button 
              onClick={() => {
                onToggleContrast(!highContrastEnabled);
                onSpeak("Mode kontras warna dikonfigurasi.");
              }}
              className="text-[#006ca5] hover:scale-105 transition-transform"
            >
              {highContrastEnabled ? (
                <ToggleRight className="h-10 w-10 text-teal-500 fill-teal-100" />
              ) : (
                <ToggleLeft className="h-10 w-10 text-gray-300" />
              )}
            </button>
          </div>

        </div>
      </div>

      {/* 1. AKUN SECTION */}
      <div className="mt-6 px-4">
        <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 pl-1 select-none">
          Akun
        </h3>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden divide-y divide-slate-100 font-semibold text-xs text-gray-700">
          
          <button 
            onClick={() => alert("Menu Edit Profil sedang disiapkan oleh tim SeTaRa.")}
            className="w-full py-4 px-5 flex items-center justify-between bg-white hover:bg-slate-50 text-left transition-all cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <User className="h-4.5 w-4.5 text-gray-500" />
              <span>Edit Profil</span>
            </div>
            <ChevronRight className="h-4 w-4 text-gray-400" />
          </button>

          <button 
            onClick={() => alert("Menu Ubah Password dalam pemeliharaan sistem.")}
            className="w-full py-4 px-5 flex items-center justify-between bg-white hover:bg-slate-50 text-left transition-all cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <Lock className="h-4.5 w-4.5 text-gray-500" />
              <span>Pasword</span>
            </div>
            <ChevronRight className="h-4 w-4 text-gray-400" />
          </button>

          <button 
            onClick={() => alert("Tidak ada riwayat aktivitas yang tersimpan.")}
            className="w-full py-4 px-5 flex items-center justify-between bg-white hover:bg-slate-50 text-left transition-all cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <History className="h-4.5 w-4.5 text-gray-500" />
              <span>Riwayat</span>
            </div>
            <ChevronRight className="h-4 w-4 text-gray-400" />
          </button>

        </div>
      </div>

      {/* 2. TENTANG SECTION */}
      <div className="mt-6 px-4">
        <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 pl-1 select-none">
          Tentang
        </h3>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden divide-y divide-slate-100 font-semibold text-xs text-gray-700">
          
          <button 
            onClick={() => handleOpenModal("adv", "Keuntungan Pakai SeTaRa")}
            className="w-full py-4 px-5 flex items-center justify-between bg-white hover:bg-slate-50 text-left transition-all cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <TrendingUp className="h-4.5 w-4.5 text-gray-500" />
              <span>Keuntungan Pakai SeTaRa</span>
            </div>
            <ChevronRight className="h-4 w-4 text-gray-400" />
          </button>

          <button 
            onClick={() => handleOpenModal("guide", "Panduan Belajar")}
            className="w-full py-4 px-5 flex items-center justify-between bg-white hover:bg-slate-50 text-left transition-all cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <BookOpen className="h-4.5 w-4.5 text-gray-500" />
              <span>Panduan</span>
            </div>
            <ChevronRight className="h-4 w-4 text-gray-400" />
          </button>

          <button 
            onClick={() => handleOpenModal("privacy", "Kebijakan Privasi SeTaRa")}
            className="w-full py-4 px-5 flex items-center justify-between bg-white hover:bg-slate-50 text-left transition-all cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <FileText className="h-4.5 w-4.5 text-gray-500" />
              <span>Kebijakan Privasi</span>
            </div>
            <ChevronRight className="h-4 w-4 text-gray-400" />
          </button>

          <button 
            onClick={() => handleOpenModal("help", "Pusat Bantuan SeTaRa")}
            className="w-full py-4 px-5 flex items-center justify-between bg-white hover:bg-slate-50 text-left transition-all cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <HelpCircle className="h-4.5 w-4.5 text-gray-500" />
              <span>Pusat Bantuan</span>
            </div>
            <ChevronRight className="h-4 w-4 text-gray-400" />
          </button>

        </div>
      </div>

      {/* Button Sig Out (matches screenshot typo exact layout) */}
      <div className="mt-8 px-4 flex justify-center w-full">
        <button
          onClick={onLogout}
          className="w-full bg-[#006ca5] hover:bg-rose-600 text-white font-extrabold text-base py-4 px-6 rounded-2xl shadow-lg transition-all active:scale-[0.98] cursor-pointer text-center leading-none select-none max-w-sm"
        >
          Sig Out
        </button>
      </div>

      {/* Modals popup for info pages */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 text-gray-800"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-white w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl flex flex-col p-6"
            >
              <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-4">
                <h3 className="font-extrabold text-sm uppercase text-[#006ca5]">
                  {activeModal === "adv" && "Keuntungan SeTaRa"}
                  {activeModal === "guide" && "Panduan Pengguna"}
                  {activeModal === "privacy" && "Kebijakan Privasi"}
                  {activeModal === "help" && "Pusat Bantuan"}
                </h3>
                <button 
                  onClick={() => setActiveModal(null)}
                  className="p-1 hover:bg-slate-100 rounded-full cursor-pointer text-gray-400"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Modal Core Contents */}
              <div className="font-semibold text-xs text-gray-600 flex-1 overflow-y-auto leading-relaxed max-h-[45vh]">
                
                {activeModal === "adv" && (
                  <ul className="flex flex-col gap-3">
                    {advantages.map((item, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span className="text-teal-500 font-extrabold">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {activeModal === "guide" && (
                  <div className="flex flex-col gap-3">
                    {guides.map((item, idx) => (
                      <p key={idx} className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                        {item}
                      </p>
                    ))}
                  </div>
                )}

                {activeModal === "privacy" && (
                  <div className="flex flex-col gap-2.5">
                    <p>
                      SeTaRa berkomitmen menjaga kerahasiaan seluruh rekaman gambar analisis dari fitur SCAN dan log obrolan AI asisten Anda.
                    </p>
                    <p>
                      Informasi lokasi GPS akses darurat SOS hanya akan dikirimkan kepada kontak wali pendamping yang didaftarkan secara sah untuk menjamin perlindungan keselamatan Anda.
                    </p>
                  </div>
                )}

                {activeModal === "help" && (
                  <div className="flex flex-col gap-3 items-center text-center">
                    <MessageCircle className="h-10 w-10 text-teal-500 animate-bounce mt-2" />
                    <p>
                      Butuh bantuan lebih mendalam dengan tentor atau kendala aplikasi? Anda dapat mengajukan aduan ke tim bantuan teknis kami.
                    </p>
                    <button 
                      onClick={() => alert("Menghubungi Hotline SeTaRa Support")}
                      className="bg-[#006ca5] hover:bg-[#005a8b] text-white py-2 px-5 rounded-full font-bold text-xs cursor-pointer mt-1"
                    >
                      Hubungi Hotline SeTaRa
                    </button>
                  </div>
                )}

              </div>

              <button
                onClick={() => setActiveModal(null)}
                className="bg-slate-100 text-gray-700 font-bold py-3 px-4 rounded-xl text-center text-xs mt-6 cursor-pointer hover:bg-slate-200 transition-all"
              >
                Kembali
              </button>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
