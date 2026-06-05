import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { ScreenType } from "../types";
import SetaraLogo from "./SetaraLogo";

interface RegisterViewProps {
  onNavigate: (screen: ScreenType) => void;
  onRegisterSuccess: (name: string, email: string) => void;
}

export default function RegisterView({ onNavigate, onRegisterSuccess }: RegisterViewProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    place: "",
    dateOfBirth: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setError("Nama lengkap harus diisi");
      return;
    }
    if (!formData.email.trim()) {
      setError("Email harus diisi");
      return;
    }
    if (!formData.phoneNumber.trim()) {
      setError("Nomor telepon harus diisi");
      return;
    }

    // Call successful register handler
    onRegisterSuccess(formData.name, formData.email);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      className="min-h-[90vh] w-full max-w-md mx-auto bg-white flex flex-col justify-between pb-8 rounded-2xl overflow-hidden shadow-2xl"
    >
      {/* Top Curved Blue Header */}
      <div className="relative w-full bg-[#006ca5] pt-4 pb-14 rounded-b-[40px] flex flex-col items-center justify-center">
        {/* Back navigation */}
        <button
          onClick={() => onNavigate(ScreenType.LOGIN)}
          className="absolute top-4 left-4 p-2 text-white hover:bg-white/15 rounded-full transition-all cursor-pointer"
        >
          <ArrowLeft className="h-6 w-6 stroke-[2.5]" />
        </button>

        {/* Small square logo card nested */}
        <div className="bg-white p-4 rounded-2xl shadow-lg flex items-center justify-center w-[110px] aspect-square mt-2">
          <SetaraLogo size={60} showText={true} textColor="text-[#006ca5]" />
        </div>
      </div>

      {/* Form Content */}
      <div className="px-6 -mt-8 relative z-10 w-full flex-1 flex flex-col">
        {/* Titles */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-black text-gray-900 tracking-tight leading-none">
            Registrasi Ke SeTaRa
          </h2>
          <p className="text-gray-500 font-medium text-xs mt-1">
            Isi datamu untuk Registrasi ke akun SeTaRa
          </p>
        </div>

        {/* Inputs */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          {/* Name */}
          <div className="w-full">
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full py-3.5 px-6 bg-[#ebe6e6] rounded-xl text-gray-800 placeholder-gray-500 font-semibold focus:outline-none focus:ring-2 focus:ring-[#006ca5]"
            />
          </div>

          {/* Email */}
          <div className="w-full">
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full py-3.5 px-6 bg-[#ebe6e6] rounded-xl text-gray-800 placeholder-gray-500 font-semibold focus:outline-none focus:ring-2 focus:ring-[#006ca5]"
            />
          </div>

          {/* Phone Number */}
          <div className="w-full">
            <input
              type="text"
              name="phoneNumber"
              placeholder="Phone Number"
              value={formData.phoneNumber}
              onChange={handleChange}
              className="w-full py-3.5 px-6 bg-[#ebe6e6] rounded-xl text-gray-800 placeholder-gray-500 font-semibold focus:outline-none focus:ring-2 focus:ring-[#006ca5]"
            />
          </div>

          {/* Place */}
          <div className="w-full">
            <input
              type="text"
              name="place"
              placeholder="Place"
              value={formData.place}
              onChange={handleChange}
              className="w-full py-3.5 px-6 bg-[#ebe6e6] rounded-xl text-gray-800 placeholder-gray-500 font-semibold focus:outline-none focus:ring-2 focus:ring-[#006ca5]"
            />
          </div>

          {/* Date of Birth */}
          <div className="w-full">
            <input
              type="text"
              name="dateOfBirth"
              placeholder="Date of birth"
              value={formData.dateOfBirth}
              onChange={handleChange}
              onFocus={(e) => (e.target.type = "date")}
              onBlur={(e) => {
                if (!e.target.value) e.target.type = "text";
              }}
              className="w-full py-3.5 px-6 bg-[#ebe6e6] rounded-xl text-gray-800 placeholder-gray-500 font-semibold focus:outline-none focus:ring-2 focus:ring-[#006ca5]"
            />
          </div>

          {error && (
            <span className="text-red-500 text-sm font-semibold text-center mt-1">
              {error}
            </span>
          )}

          {/* Submit button */}
          <button
            type="submit"
            className="w-full bg-[#006ca5] hover:bg-[#005a8b] text-white py-4 px-6 rounded-2xl font-extrabold tracking-wide mt-4 shadow-lg transition-all active:scale-[0.98] cursor-pointer text-center text-lg leading-none"
          >
            Registrasi
          </button>
        </form>
      </div>
    </motion.div>
  );
}
