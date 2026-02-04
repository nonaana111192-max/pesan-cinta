"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function StageThree({ next }) {
  const [count, setCount] = useState(0);
  const [side, setSide] = useState(-1);

  const handleClick = () => {
    if (count >= 3) return;
    setCount((c) => c + 1);
    setSide((s) => -s); // hati kabur dikit
  };

  useEffect(() => {
    if (count === 3) {
      const t = setTimeout(next, 1000);
      return () => clearTimeout(t);
    }
  }, [count, next]);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md max-w-md text-center">
      <p className="text-gray-600 text-sm">
        Ayo kita main sebuah permainan kecil.
        <br />
        Coba tangkap hati ini sebanyak 3 kali 💓
      </p>
      <p className="text-xs text-gray-400 mb-6">
        karena hati ini akan selalu kembali, kalau kamu menyentuhnya 🤍
      </p>

      <div className="relative h-32 flex items-center justify-center">
        {/* target */}
        <div className="absolute w-20 h-20 rounded-full border border-gray-300 opacity-30" />

        {/* hati */}
        <motion.button
          onClick={handleClick}
          whileTap={{ scale: 0.9 }}
          animate={{
            x: side * 40,
            scale: 1 + count * 0.05,
            opacity: 0.5 + count * 0.15,
          }}
          transition={{
            type: "spring",
            stiffness: 120,
            damping: 12,
          }}
          className="text-4xl cursor-pointer"
        >
          🤍
        </motion.button>
      </div>

      <p className="mt-4 text-xs text-gray-400">
        {count}/3
      </p>
    </div>
  );
}
