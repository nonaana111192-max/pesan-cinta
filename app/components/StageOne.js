"use client";
import { motion } from "framer-motion";

export default function StageOne({ next, name }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white p-6 rounded-2xl shadow-md max-w-md"
    >
      <motion.h1
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl font-semibold mb-4 text-center"
      >
        Halo, kamu 🤍
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35 }}
        className="text-gray-600 leading-relaxed text-base text-center"
      >
        Hai{" "}
        <span className="font-medium text-gray-800">
          {name}
        </span>{" "}
        ✨
        <br />
        <span className="text-sm text-gray-500">(ANBS)</span>
        <br /><br />
        Seseorang yang paling terkasih, tersayang,
        <br />
        dan selalu punya tempat istimewa
        <br />
        di hati ini 🤍
      </motion.p>

      <div className="text-center">
        <button
          onClick={next}
          className="mt-8 px-6 py-2 bg-pink-500 text-white rounded-xl"
        >
          lanjut
        </button>
      </div>
    </motion.div>
  );
}
