import React from "react";
import { motion } from "framer-motion";

function Letter() {
  return (
    <motion.div
      initial={{ rotateX: 12 }}
      animate={{ rotateX: 0 }}
      transition={{ duration: 0.8 }}
      className="w-80 bg-[#fffdf8] rounded-3xl px-6 py-7 shadow-[0_40px_100px_rgba(0,0,0,0.35)]"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      <h2
        className="text-3xl text-center text-pink-600 mb-4"
        style={{ fontFamily: "'Great Vibes', cursive" }}
      >
        💖 Happy Birthday 💖
      </h2>

      <p className="text-gray-700 text-[14px] leading-relaxed text-center">
  💖 On this beautiful day, I just want you to know how incredibly special you are to me. 
  Your smile has a way of making everything feel lighter, your presence turns ordinary moments into memories, 
  and your laughter is honestly my favorite sound in the world ✨. 
  Every time you exist — just being *you* — you make life a little more magical 🌸. 
  I hope this birthday wraps you in the same warmth, love, and happiness that you give to everyone around you 🎀. 
  This little surprise may come from a box… but the feelings behind it come straight from my heart ❤️.  
  And no matter where life takes us, I hope you always remember that someone out there is silently cheering for you, 
  believing in you, and wishing for your smile every single day 🌷.  
  May all your dreams find their way to you, just like you’ve unknowingly found your way into my heart 💫
</p>


    </motion.div>
  );
}

export default Letter;
