import React from "react";
import { 
  Home, 
  Sparkles, 
  Camera, 
  MessageSquare, 
  User 
} from "lucide-react";
import { TabType } from "../types";

interface BottomNavBarProps {
  activeTab: TabType;
  onChangeTab: (tab: TabType) => void;
}

export default function BottomNavBar({ activeTab, onChangeTab }: BottomNavBarProps) {
  return (
    <div className="fixed bottom-0 inset-x-0 bg-white border-t border-slate-100 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] rounded-t-[26px] z-40 max-w-md mx-auto h-[72px] flex items-center justify-around px-4">
      
      {/* 1. Tab Home */}
      <button
        onClick={() => onChangeTab(TabType.HOME)}
        className="flex flex-col items-center justify-center p-2.5 rounded-full transition-all cursor-pointer relative"
      >
        <Home 
          className={`h-5 w-5 stroke-[2.2] transition-colors ${activeTab === TabType.HOME ? "text-[#006ca5]" : "text-gray-400 group-hover:text-gray-600"}`} 
        />
        <span 
          className={`text-[8.5px] font-extrabold uppercase mt-1 tracking-wider ${activeTab === TabType.HOME ? "text-[#006ca5]" : "text-gray-400"}`}
        >
          Beranda
        </span>
        {activeTab === TabType.HOME && (
          <span className="absolute bottom-0.5 h-1 w-4 bg-[#006ca5] rounded-full"></span>
        )}
      </button>

      {/* 2. Tab Eksplorasi (AI Assist) */}
      <button
        onClick={() => onChangeTab(TabType.EKSPLORASI)}
        className="flex flex-col items-center justify-center p-2.5 rounded-full transition-all cursor-pointer relative"
      >
        <Sparkles 
          className={`h-5 w-5 stroke-[2.2] transition-colors ${activeTab === TabType.EKSPLORASI ? "text-[#006ca5]" : "text-gray-400 group-hover:text-gray-600"}`} 
        />
        <span 
          className={`text-[8.5px] font-extrabold uppercase mt-1 tracking-wider ${activeTab === TabType.EKSPLORASI ? "text-[#006ca5]" : "text-gray-400"}`}
        >
          AI Bantu
        </span>
        {activeTab === TabType.EKSPLORASI && (
          <span className="absolute bottom-0.5 h-1 w-4 bg-[#006ca5] rounded-full"></span>
        )}
      </button>

      {/* 3. CENTER FLOATING TAB SCAN */}
      <div className="relative -mt-9">
        <button
          onClick={() => onChangeTab(TabType.SCAN)}
          className={`h-16 w-16 rounded-full flex flex-col items-center justify-center border-4 border-white shadow-[0_5px_15px_rgba(0,108,165,0.35)] transition-all transform cursor-pointer active:scale-95 ${activeTab === TabType.SCAN ? "bg-teal-500 text-white scale-105" : "bg-[#006ca5] text-white hover:bg-[#005a8b]"}`}
        >
          <Camera className="h-6 w-6 stroke-[2.5]" />
          <span className="text-[7.5px] font-black uppercase tracking-wider mt-0.5 text-center px-1">
            SCAN AI
          </span>
        </button>
      </div>

      {/* 4. Tab Diskusi */}
      <button
        onClick={() => onChangeTab(TabType.DISKUSI)}
        className="flex flex-col items-center justify-center p-2.5 rounded-full transition-all cursor-pointer relative"
      >
        <MessageSquare 
          className={`h-5 w-5 stroke-[2.2] transition-colors ${activeTab === TabType.DISKUSI ? "text-[#006ca5]" : "text-gray-400 group-hover:text-gray-600"}`} 
        />
        <span 
          className={`text-[8.5px] font-extrabold uppercase mt-1 tracking-wider ${activeTab === TabType.DISKUSI ? "text-[#006ca5]" : "text-gray-400"}`}
        >
          Diskusi
        </span>
        {activeTab === TabType.DISKUSI && (
          <span className="absolute bottom-0.5 h-1 w-4 bg-[#006ca5] rounded-full"></span>
        )}
      </button>

      {/* 5. Tab Profil */}
      <button
        onClick={() => onChangeTab(TabType.PROFIL)}
        className="flex flex-col items-center justify-center p-2.5 rounded-full transition-all cursor-pointer relative"
      >
        <User 
          className={`h-5 w-5 stroke-[2.2] transition-colors ${activeTab === TabType.PROFIL ? "text-[#006ca5]" : "text-gray-400 group-hover:text-gray-600"}`} 
        />
        <span 
          className={`text-[8.5px] font-extrabold uppercase mt-1 tracking-wider ${activeTab === TabType.PROFIL ? "text-[#006ca5]" : "text-gray-400"}`}
        >
          Profil
        </span>
        {activeTab === TabType.PROFIL && (
          <span className="absolute bottom-0.5 h-1 w-4 bg-[#006ca5] rounded-full"></span>
        )}
      </button>

    </div>
  );
}
