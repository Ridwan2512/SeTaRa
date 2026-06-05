import React, { useState } from "react";
import { ScreenType, TabType } from "./types";
import WelcomeView from "./components/WelcomeView";
import LoginView from "./components/LoginView";
import RegisterView from "./components/RegisterView";
import PhoneLoginView from "./components/PhoneLoginView";
import OtpView from "./components/OtpView";
import BottomNavBar from "./components/BottomNavBar";
import HomeTab from "./components/HomeTab";
import EksplorasiTab from "./components/EksplorasiTab";
import ScanTab from "./components/ScanTab";
import DiskusiTab from "./components/DiskusiTab";
import ProfilTab from "./components/ProfilTab";

export default function App() {
  const [screen, setScreen] = useState<ScreenType>(ScreenType.WELCOME);
  const [tab, setTab] = useState<TabType>(TabType.HOME);
  
  // User Profile State
  const [userName, setUserName] = useState("Ahmad Ridwan");
  const [userEmail, setUserEmail] = useState("5554230011@untirta.ac.id");
  const [phoneForOtp, setPhoneForOtp] = useState("85811029467");

  // Accessibility States
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [highContrast, setHighContrast] = useState(false);
  const [fontSizeLarge, setFontSizeLarge] = useState(false);

  // Text-To-Speech Indonesian engine helper API
  const handleSpeak = (text: string) => {
    if (!voiceEnabled || !("speechSynthesis" in window)) return;
    
    // Clear previous queues
    window.speechSynthesis.cancel();
    
    // Clean text markup if any
    const cleanText = text
      .substring(0, 320) // Limit reading length to prevent infinite speech
      .replace(/[*_#`~[\]]/g, "");

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = "id-ID";
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    
    window.speechSynthesis.speak(utterance);
  };

  const handleMute = () => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  };

  // Navigations
  const handleLoginSuccess = (name: string) => {
    setUserName(name);
    setScreen(ScreenType.MAIN);
    handleSpeak(`Login sukses. Selamat belajar kembali, ${name}.`);
  };

  const handleRegisterSuccess = (name: string, email: string) => {
    setUserName(name);
    setUserEmail(email);
    setScreen(ScreenType.MAIN);
    handleSpeak(`Registrasi berhasil. Akun dibuat atas nama ${name}. Selamat belajar!`);
  };

  const handleRequestOtp = (phone: string) => {
    setPhoneForOtp(phone);
    setScreen(ScreenType.OTP);
    handleSpeak("Kode verifikasi OTP sudah dikirimkan.");
  };

  const handleVerifyOtpSuccess = () => {
    setScreen(ScreenType.MAIN);
    handleSpeak(`Verifikasi OTP berhasil. Selamat kembali di SeTaRa.`);
  };

  const handleLogout = () => {
    setScreen(ScreenType.WELCOME);
    setTab(TabType.HOME);
    handleSpeak("Anda telah keluar dari aplikasi SeTaRa.");
  };

  return (
    <div className={`min-h-screen bg-[#f1f5f9] flex items-center justify-center py-4 px-2 select-none ${highContrast ? "dark-theme-contrast" : ""}`}>
      {/* Smartphone emulator screen wrapper frame */}
      <div 
        id="phone_frame"
        className={`w-full max-w-md bg-white shadow-2xl relative overflow-hidden flex flex-col justify-between transition-all duration-300 rounded-[40px] border border-slate-200/80 min-h-[92vh] ${
          fontSizeLarge ? "text-lg" : "text-sm"
        } ${highContrast ? "border-amber-400 border-4 bg-slate-950 text-yellow-300" : ""}`}
        style={{
          boxShadow: "0 25px 60px -15px rgba(0, 30, 60, 0.25)"
        }}
      >
        {/* Real Dynamic Top Status Bar inside phone emulator */}
        <div className={`py-2 px-6 flex justify-between items-center text-[10px] uppercase font-bold shrink-0 ${highContrast ? "bg-slate-900 border-b border-amber-400 text-yellow-300" : "bg-slate-50 text-gray-500"}`}>
          <span className="tracking-widest">SeTaRa Inklusif</span>
          <div className="flex items-center gap-2">
            <span>2026-06-05</span>
            <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-ping"></span>
            <span>LTE</span>
          </div>
        </div>

        {/* Dynamic Route Screen Swapping */}
        <div className="flex-1 w-full overflow-hidden flex flex-col">
          {screen === ScreenType.WELCOME && (
            <WelcomeView onNavigate={setScreen} />
          )}

          {screen === ScreenType.LOGIN && (
            <LoginView 
              onNavigate={setScreen} 
              onLoginSuccess={handleLoginSuccess}
            />
          )}

          {screen === ScreenType.REGISTER && (
            <RegisterView 
              onNavigate={setScreen} 
              onRegisterSuccess={handleRegisterSuccess}
            />
          )}

          {screen === ScreenType.PHONE_LOGIN && (
            <PhoneLoginView 
              onNavigate={setScreen} 
              onRequestOtp={handleRequestOtp}
            />
          )}

          {screen === ScreenType.OTP && (
            <OtpView 
              onNavigate={setScreen} 
              fullPhoneNumber={phoneForOtp}
              onVerifySuccess={handleVerifyOtpSuccess}
            />
          )}

          {screen === ScreenType.MAIN && (
            <div className="flex-1 w-full overflow-hidden flex flex-col justify-between">
              
              {tab === TabType.HOME && (
                <HomeTab 
                  userName={userName} 
                  onSelectTab={setTab}
                  voiceSynthesisEnabled={voiceEnabled}
                  onSpeak={handleSpeak}
                />
              )}

              {tab === TabType.EKSPLORASI && (
                <EksplorasiTab 
                  userName={userName} 
                  voiceSynthesisEnabled={voiceEnabled}
                  onSpeak={handleSpeak}
                  onMute={handleMute}
                />
              )}

              {tab === TabType.SCAN && (
                <ScanTab 
                  voiceSynthesisEnabled={voiceEnabled}
                  onSpeak={handleSpeak}
                />
              )}

              {tab === TabType.DISKUSI && (
                <DiskusiTab 
                  userName={userName}
                />
              )}

              {tab === TabType.PROFIL && (
                <ProfilTab 
                  userName={userName}
                  onLogout={handleLogout}
                  voiceSynthesisEnabled={voiceEnabled}
                  onToggleVoice={setVoiceEnabled}
                  highContrastEnabled={highContrast}
                  onToggleContrast={setHighContrast}
                  fontSizeLarge={fontSizeLarge}
                  onToggleFontSize={setFontSizeLarge}
                />
              )}

              {/* Navigation persistent bar */}
              <BottomNavBar activeTab={tab} onChangeTab={setTab} />
            </div>
          )}
        </div>

        {/* Accessibility indicators bar when activated */}
        {(voiceEnabled || highContrast || fontSizeLarge) && screen === ScreenType.MAIN && (
          <div className="bg-[#43b0ad] text-white text-[9px] py-1 px-4 flex justify-between items-center font-bold font-sans tracking-wide shrink-0">
            <span>Aksesibilitas Aktif</span>
            <div className="flex gap-2">
              {voiceEnabled && <span>• Suara Baca</span>}
              {fontSizeLarge && <span>• Huruf Besar</span>}
              {highContrast && <span>• High Contrast</span>}
            </div>
          </div>
        )}
      </div>

      {/* Embedded High Contrast custom classes mapping inside page */}
      <style>{`
        .dark-theme-contrast {
          background-color: #020617 !important;
        }
        .dark-theme-contrast #phone_frame {
          background-color: #090d16 !important;
          color: #fef08a !important;
          border-color: #f59e0b !important;
        }
        .dark-theme-contrast input {
          background-color: #1e293b !important;
          color: #ffffff !important;
          border: 1px solid #f59e0b !important;
        }
        .dark-theme-contrast button {
          color: #ffffff !important;
        }
      `}</style>
    </div>
  );
}

