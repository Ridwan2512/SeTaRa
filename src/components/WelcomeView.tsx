import React from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { ScreenType } from "../types";
import SetaraLogo from "./SetaraLogo";

interface WelcomeViewProps {
  onNavigate: (screen: ScreenType) => void;
}

export default function WelcomeView({ onNavigate }: WelcomeViewProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="flex flex-col items-center justify-between min-h-[85vh] w-full max-w-md mx-auto px-6 py-12"
    >
      <div className="flex-1 flex flex-col items-center justify-center">
        {/* Giant Logo */}
        <SetaraLogo size={150} showText={true} />
        <p className="text-gray-500 font-medium text-center mt-4 max-w-xs text-sm leading-relaxed">
          Kesetaraan Akses Pendidikan bagi Siswa Disabilitas Indonesia
        </p>
      </div>

      <div className="w-full flex flex-col gap-4 mt-8">
        {/* Blue button Masuk */}
        <button
          onClick={() => onNavigate(ScreenType.LOGIN)}
          className="w-full bg-[#006ca5] hover:bg-[#005a8b] text-white font-semibold py-4 px-6 rounded-full flex items-center justify-between transition-all shadow-md cursor-pointer active:scale-[0.98]"
        >
          <span className="text-base font-bold tracking-wide">Masuk</span>
          <ArrowRight className="h-6 w-6 stroke-[2.5]" />
        </button>

        {/* White button with blue border Registrasi */}
        <button
          onClick={() => onNavigate(ScreenType.REGISTER)}
          className="w-full bg-white hover:bg-slate-50 text-[#006ca5] border-2 border-[#006ca5] font-semibold py-4 px-6 rounded-full flex items-center justify-between transition-all cursor-pointer active:scale-[0.98]"
        >
          <span className="text-base font-bold tracking-wide">Registrasi</span>
          <ArrowRight className="h-6 w-6 stroke-[2.5]" />
        </button>
      </div>
    </motion.div>
  );
}
