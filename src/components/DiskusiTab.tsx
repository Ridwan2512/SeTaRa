import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Search, 
  Send, 
  Mic, 
  Camera, 
  Plus, 
  MessageSquare, 
  Heart, 
  Share2, 
  MessageCircle,
  Menu,
  Bell 
} from "lucide-react";
import { ForumPost } from "../types";

interface DiskusiTabProps {
  userName: string;
}

export default function DiskusiTab({ userName }: DiskusiTabProps) {
  const [posts, setPosts] = useState<ForumPost[]>([
    {
      id: "p1",
      author: "Fakrul",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150",
      time: "08.09",
      content: "Menurut teman-teman, apakah pembelajaran menggunakan audio dan AR lebih mudah dipahami dibanding buku biasa?"
    },
    {
      id: "p2",
      author: "Ridwan",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150",
      time: "08.11",
      content: "Menurut saya lebih mudah, karena ada penjelasan suara yang membantu memahami materi tanpa harus membaca terlalu banyak."
    },
    {
      id: "p3",
      author: "Ali",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
      time: "08.13",
      content: "Saya jadi lebih semangat belajar karena materi bisa dijelaskan secara visual dan audio sekaligus."
    }
  ]);

  const [inputVal, setInputVal] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    // Create current time HH.MM
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, "0");
    const minutes = now.getMinutes().toString().padStart(2, "0");
    const currentTimeStr = `${hours}.${minutes}`;

    const newPost: ForumPost = {
      id: "p_" + Date.now(),
      author: userName || "Ahmad Ridwan",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150", // Current user
      time: currentTimeStr,
      content: inputVal,
      isCurrentUser: true,
    };

    setPosts([...posts, newPost]);
    setInputVal("");
  };

  const filteredPosts = posts.filter(post => 
    post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex-1 flex flex-col overflow-hidden w-full pb-20 bg-[#f8fafc] font-sans">
      
      {/* Forum Discussion Header */}
      <div className="bg-[#146ea1] py-4 px-5 shrink-0 text-white flex flex-col gap-3 rounded-b-3xl shadow-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Menu className="h-5 w-5 text-white/80 cursor-pointer" />
            <h2 className="text-xl font-extrabold tracking-tight">Diskusi</h2>
          </div>
          <Bell className="h-5 w-5 text-white/80 cursor-pointer animate-pulse" />
        </div>

        {/* Search Field */}
        <div className="bg-white rounded-xl px-4 py-2 text-gray-800 flex items-center gap-2 shadow-inner">
          <Search className="h-4.5 w-4.5 text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 bg-transparent placeholder-gray-400 text-xs font-bold focus:outline-none"
          />
        </div>
      </div>

      {/* Discussion List */}
      <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-4">
        {filteredPosts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-gray-400 font-semibold gap-2">
            <MessageSquare className="h-10 w-10 text-gray-300" />
            <p className="text-xs">Tidak ada diskusi yang cocok dicari.</p>
          </div>
        ) : (
          filteredPosts.map((post) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-4 rounded-2xl border bg-white flex flex-col gap-3 shadow-sm ${post.isCurrentUser ? "border-sky-200 bg-sky-50/10" : "border-slate-100"}`}
            >
              {/* Profile card and timeline */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full overflow-hidden bg-slate-100 border">
                    <img
                      src={post.avatar}
                      alt={post.author}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-[#0c4a6e]">{post.author}</h4>
                    <span className="text-gray-400 text-[10px] font-bold block">{post.time}</span>
                  </div>
                </div>

                <span className="bg-slate-100 text-slate-500 font-bold text-[9px] py-1 px-2.5 rounded-full uppercase tracking-wider">
                  Siswa
                </span>
              </div>

              {/* Message Content */}
              <p className="text-slate-700 text-xs font-semibold leading-relaxed leading-normal tracking-wide">
                {post.content}
              </p>

              {/* Interactive buttons */}
              <div className="flex items-center gap-4 border-t border-slate-50 pt-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">
                <button 
                  onClick={() => alert("Anda menyukai pendapat ini.")}
                  className="flex items-center gap-1 hover:text-rose-500 transition-colors cursor-pointer"
                >
                  <Heart className="h-3.5 w-3.5" />
                  <span>Suka</span>
                </button>
                <button 
                  onClick={() => alert("Balasan utas komentar sedang dipersiapkan.")}
                  className="flex items-center gap-1 hover:text-[#006ca5] transition-colors cursor-pointer"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Balas</span>
                </button>
                <button 
                  onClick={() => alert("Tautan diskusi disalin.")}
                  className="flex items-center gap-1 hover:text-emerald-600 transition-colors cursor-pointer"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  <span>Bagikan</span>
                </button>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Write Reply Footer */}
      <div className="bg-white px-4 py-3 border-t border-slate-100 shrink-0 flex items-center gap-3">
        <button 
          onClick={() => alert("Input foto media dalam pengembangan.")}
          className="bg-[#ebe6e6] hover:bg-slate-200 p-3 rounded-full text-slate-600 cursor-pointer transition-all active:scale-95"
        >
          <Plus className="h-5 w-5" />
        </button>

        <form onSubmit={handlePostComment} className="flex-1 bg-[#ebe6e6] rounded-full px-5 py-2.5 flex items-center gap-2">
          <input
            type="text"
            placeholder="Send Message"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            className="flex-1 bg-transparent text-gray-800 placeholder-gray-500 font-bold text-sm focus:outline-none"
          />
          
          <button 
            type="button" 
            onClick={() => alert("Input kamera dalam pengembangan.")}
            className="text-gray-500 hover:text-gray-800 p-1 cursor-pointer"
          >
            <Camera className="h-4.5 w-4.5" />
          </button>
          <button 
            type="button" 
            onClick={() => {
              setInputVal("Saya kepingin gabung kelas inkusif jam 13.00!");
            }}
            className="text-gray-500 hover:text-[#006ca5] p-1 cursor-pointer"
          >
            <Mic className="h-4.5 w-4.5" />
          </button>
        </form>

        <button
          onClick={handlePostComment}
          className="bg-[#006ca5] hover:bg-[#005a8b] text-white p-3.5 rounded-full shadow-md cursor-pointer transition-all active:scale-95"
        >
          <Send className="h-4.5 w-4.5 stroke-[2.5]" />
        </button>
      </div>

    </div>
  );
}
