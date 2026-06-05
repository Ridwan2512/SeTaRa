import React, { useState, useRef } from "react";
import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { ScreenType } from "../types";
import SetaraLogo from "./SetaraLogo";

interface OtpViewProps {
  onNavigate: (screen: ScreenType) => void;
  fullPhoneNumber: string;
  onVerifySuccess: () => void;
}

export default function OtpView({ onNavigate, fullPhoneNumber, onVerifySuccess }: OtpViewProps) {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [error, setError] = useState("");
  const inputRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];

  const handleInputChange = (index: number, value: string) => {
    // Only accept numbers
    const cleanValue = value.replace(/[^0-9]/g, "");
    if (!cleanValue) {
      const newOtp = [...otp];
      newOtp[index] = "";
      setOtp(newOtp);
      return;
    }

    const newOtp = [...otp];
    newOtp[index] = cleanValue.substring(cleanValue.length - 1);
    setOtp(newOtp);
    setError("");

    // Move to next input
    if (index < 3 && cleanValue) {
      inputRefs[index + 1].current?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs[index - 1].current?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const joinedOtp = otp.join("");
    if (joinedOtp.length < 4) {
      setError("Masukkan 4 digit kode verifikasi");
      return;
    }
    // Verify success
    onVerifySuccess();
  };

  const handleResend = () => {
    alert("Kode verifikasi baru telah dikirimkan ke nomor +62" + fullPhoneNumber);
    setOtp(["", "", "", ""]);
    inputRefs[0].current?.focus();
    setError("");
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      className="min-h-[90vh] w-full max-w-md mx-auto bg-white flex flex-col justify-between pb-8 rounded-2xl overflow-hidden shadow-2xl"
    >
      {/* Top curved banner */}
      <div className="relative w-full bg-[#006ca5] pt-4 pb-14 rounded-b-[40px] flex flex-col items-center justify-center">
        <button
          onClick={() => onNavigate(ScreenType.PHONE_LOGIN)}
          className="absolute top-4 left-4 p-2 text-white hover:bg-white/15 rounded-full transition-all cursor-pointer"
        >
          <ArrowLeft className="h-6 w-6 stroke-[2.5]" />
        </button>

        <div className="bg-white p-4 rounded-2xl shadow-lg flex items-center justify-center w-[110px] aspect-square mt-2">
          <SetaraLogo size={60} showText={true} textColor="text-[#006ca5]" />
        </div>
      </div>

      {/* Main Form content */}
      <div className="px-6 -mt-8 relative z-10 w-full flex-1 flex flex-col justify-center">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-black text-gray-900 tracking-tight leading-none">
            Kode Verifikasi
          </h2>
          <p className="text-gray-500 font-semibold text-xs mt-2 max-w-[280px] mx-auto leading-relaxed">
            Kami sudah mengirim kode Verifikasi Ke Nomor telepon{" "}
            <span className="text-gray-900 font-extrabold block mt-0.5">
              +62 {fullPhoneNumber || "8**********67"}
            </span>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {/* OTP Box Inputs */}
          <div className="flex justify-center gap-4">
            {otp.map((val, idx) => (
              <input
                key={idx}
                ref={inputRefs[idx]}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={val}
                onChange={(e) => handleInputChange(idx, e.target.value)}
                onKeyDown={(e) => handleKeyDown(idx, e)}
                className="w-14 h-14 bg-[#ebe6e6] rounded-2xl text-center text-2xl font-extrabold text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#006ca5] ring-offset-2 transition-all shadow-sm"
              />
            ))}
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
            Submit
          </button>
        </form>

        <div className="text-center mt-6 text-sm text-gray-500 font-medium">
          Dont recive Code?{" "}
          <button
            onClick={handleResend}
            className="text-[#006ca5] hover:underline font-extrabold cursor-pointer"
          >
            Re-Send
          </button>
        </div>
      </div>
    </motion.div>
  );
}
