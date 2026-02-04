"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

export default function StageFour() {
  const [noCount, setNoCount] = useState(0);
  const [accepted, setAccepted] = useState(false);

  const noMessages = [
    "jawaban ini tidak bisa diterima",
    "coba lagi dengan jawaban lain",
    "ah… jawabannya masih salah",
  ];

  useEffect(() => {
    if (accepted) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  }, [accepted]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white p-6 rounded-2xl shadow-md max-w-md text-center"
    >
      <AnimatePresence mode="wait">
        {!accepted ? (
          <motion.div
            key="question"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            <p className="text-gray-700 text-sm leading-relaxed mb-6">
              Walaupun hubungan kita yang tidak biasa,
              <br />
              maukah kau selalu bahagia,
              <br />
              dan terus menyayangi aku dengan sungguh?
            </p>

            {noCount > 0 && (
              <motion.p
                key={noCount}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs text-rose-500 mb-4"
              >
                {noMessages[Math.min(noCount - 1, noMessages.length - 1)]}
              </motion.p>
            )}

            <div className="flex justify-center gap-4">
              <button
                onClick={() => setAccepted(true)}
                className="px-6 py-2 bg-pink-500 text-white rounded-xl text-sm shadow active:scale-95"
              >
                Iya
              </button>

              <motion.button
                onClick={() => setNoCount((c) => c + 1)}
                whileHover={{ x: [-2, 2, -2, 0] }}
                transition={{ duration: 0.3 }}
                className="px-4 py-2 border rounded-xl text-sm text-gray-500"
              >
                Mungkin tidak
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="accepted"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-10"
          >
            <p className="text-2xl font-medium text-gray-800">
              Terimakasih
            </p>
            <p className="text-lg text-pink-500 mt-2">
              Jelekku Sayang! 🤍
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
