import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, Smartphone } from "lucide-react";
import { ScreenType } from "../types";
import SetaraLogo from "./SetaraLogo";

interface PhoneLoginViewProps {
  onNavigate: (screen: ScreenType) => void;
  onRequestOtp: (phoneNumber: string) => void;
}

export default function PhoneLoginView({ onNavigate, onRequestOtp }: PhoneLoginViewProps) {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber.trim()) {
      setError("Masukkan nomor telepon secara lengkap");
      return;
    }
    onRequestOtp(phoneNumber);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 10 }}
      className="min-h-[90vh] w-full max-w-md mx-auto bg-white flex flex-col justify-between pb-8 rounded-2xl overflow-hidden shadow-2xl"
    >
      {/* Top Banner Curved */}
      <div className="relative w-full bg-[#006ca5] pt-4 pb-14 rounded-b-[40px] flex flex-col items-center justify-center">
        <button
          onClick={() => onNavigate(ScreenType.LOGIN)}
          className="absolute top-4 left-4 p-2 text-white hover:bg-white/15 rounded-full transition-all cursor-pointer"
        >
          <ArrowLeft className="h-6 w-6 stroke-[2.5]" />
        </button>

        <div className="bg-white p-4 rounded-2xl shadow-lg flex items-center justify-center w-[110px] aspect-square mt-2">
          <SetaraLogo size={60} showText={true} textColor="text-[#006ca5]" />
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 -mt-8 relative z-10 w-full flex-1 flex flex-col justify-center">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-black text-gray-900 tracking-tight leading-none">
            Login Ke SeTaRa
          </h2>
          <p className="text-gray-500 font-semibold text-xs mt-1">
            Login dengan nomor telepon kamu
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="relative w-full flex items-center bg-[#ebe6e6] rounded-xl overflow-hidden px-4 py-3.5">
            <Smartphone className="h-5 w-5 text-gray-500 mr-2" />
            <span className="text-gray-700 font-bold mr-1">+62</span>
            <input
              type="tel"
              placeholder="8**********"
              value={phoneNumber}
              onChange={(e) => {
                setPhoneNumber(e.target.value.replace(/[^0-9]/g, ""));
                setError("");
              }}
              className="w-full bg-transparent text-gray-800 placeholder-gray-400 font-bold tracking-wider focus:outline-none"
            />
          </div>

          {error && (
            <span className="text-red-500 text-sm font-semibold text-center block">
              {error}
            </span>
          )}

          <button
            type="submit"
            className="w-full bg-[#006ca5] hover:bg-[#005a8b] text-white py-4 px-6 rounded-2xl font-extrabold text-lg shadow-lg cursor-pointer transition-all active:scale-95 text-center mt-2 leading-none"
          >
            Request OTP
          </button>
        </form>

        <div className="text-center mt-6 text-sm text-gray-500 font-medium">
          Not Registered yet?{" "}
          <button
            onClick={() => onNavigate(ScreenType.REGISTER)}
            className="text-[#006ca5] hover:underline font-extrabold cursor-pointer"
          >
            Create on Account
          </button>
        </div>
      </div>
    </motion.div>
  );
}
