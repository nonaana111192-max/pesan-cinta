"use client";
import { motion } from "framer-motion";

export default function StageTwo({ next }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white p-6 rounded-2xl shadow-md max-w-md text-gray-700 leading-relaxed text-sm"
    >
      <p>
        Andai kita diberi kuasa untuk memutar waktu,
        <br />
        untuk benar-benar menjalani apa yang kita inginkan
        <br />
        dan kita usahakan bersama,
        <br /><br />
        kamu akan tahu betapa luas dan dalam
        <br />
        rasa yang kuberikan padamu.
        <br /><br />
        Tak akan kubiarkan kesedihan
        <br />
        bersembunyi di relung hatimu yang rapuh.
        <br /><br />
        Akan terus kuupayakan
        <br />
        agar rasa tenang, senang, dan nyaman
        <br />
        tumbuh kokoh,
        <br />
        mengisi seluruh hatimu —
        <br />
        jiwa dan raga. 🤍
      </p>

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
