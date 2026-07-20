"use client";

import { motion } from "framer-motion";
import { Camera, Heart, Play, TrendingUp, Sparkles, MessageCircle } from "lucide-react";
import Image from "next/image";

export default function AnimatedMaya() {
  return (
    <div className="relative w-full max-w-md aspect-square mx-auto flex items-center justify-center mt-10 lg:mt-0">
      
      {/* Speech Bubble (Maya talking to the user) */}
      <motion.div
        initial={{ opacity: 0, y: 10, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute -top-12 sm:-top-8 right-0 sm:-right-10 z-20 bg-white px-5 py-3 rounded-2xl rounded-bl-none shadow-[0_10px_25px_rgb(0,0,0,0.1)] border border-gray-100"
      >
        <p className="text-sm sm:text-base font-medium text-[var(--foreground)]">
          Ողջո՜ւյն, ես Մայան եմ 👋<br/>
          <span className="text-gray-500 text-xs sm:text-sm">Ինչպե՞ս կարող եմ օգնել:</span>
        </p>
      </motion.div>

      {/* Main Character Image - Pure White Circle like reference */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center"
      >
        <div className="relative w-full h-full rounded-full overflow-hidden border-[12px] border-white shadow-[0_20px_50px_rgb(0,0,0,0.15)] bg-white">
          <Image
            src="/maya-avatar.png"
            alt="Maya 3D Avatar"
            fill
            className="object-cover object-center"
            priority
          />
        </div>
      </motion.div>

      {/* Floating Elements - matching reference style */}
      <motion.div
        animate={{ y: [0, 15, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute top-10 -left-6 sm:top-16 sm:-left-4 bg-white p-4 rounded-3xl shadow-[0_15px_35px_rgb(0,0,0,0.08)] text-[#dc2743]"
      >
        <Heart size={32} className="fill-[#dc2743]" />
      </motion.div>

      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-16 -right-4 sm:top-20 sm:-right-8 bg-white p-4 rounded-3xl shadow-[0_15px_35px_rgb(0,0,0,0.08)] text-[#a31566]"
      >
        <MessageCircle size={32} />
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0], x: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        className="absolute bottom-16 -left-4 sm:bottom-20 sm:-left-6 bg-white p-4 rounded-3xl shadow-[0_15px_35px_rgb(0,0,0,0.08)] text-[#00c853]"
      >
        <TrendingUp size={32} strokeWidth={3} />
      </motion.div>

      <motion.div
        animate={{ y: [0, -15, 0], x: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-12 right-0 sm:bottom-16 sm:right-0 bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white p-5 rounded-full shadow-[0_15px_30px_rgb(220,39,67,0.4)]"
      >
        <Play size={28} fill="currentColor" className="ml-1" />
      </motion.div>
      
      <motion.div
        animate={{ scale: [1, 1.2, 1], rotate: [0, 45, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
        className="absolute top-0 right-20 sm:-top-4 sm:right-28 text-[#ffd700]"
      >
        <Sparkles size={28} fill="currentColor" />
      </motion.div>
    </div>
  );
}
