import React, { useState } from "react";
import { motion } from "framer-motion";
import Letter from "../component/Letter";

function GiftReveal() {
  const [open, setOpen] = useState(false);

  return (
    <div className="h-screen w-full flex items-center justify-center bg-linear-to-br from-[#ff9a9e] to-[#fad0c4] overflow-hidden">
      <div className="perspective">
        {/* LETTER */}
        <motion.div
          initial={{ y: 40, opacity: 0, scale: 0.9 }}
          animate={open ? { y: -190, opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="absolute left-1/2 -translate-x-1/2 z-30"
        >
          {open && <Letter />}
        </motion.div>

        {/* BOX */}
        {/* 🎁 PREMIUM REALISTIC GIFT BOX */}
        <div
          onClick={() => !open && setOpen(true)}
          className="relative w-72 h-48 preserve-3d cursor-pointer"
        >
          {/* 🎀 LID */}
          <motion.div
            animate={open ? { rotateX: -115, y: -70 } : { rotateX: 0 }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
            className="absolute -top-16 left-0 w-full h-28 origin-bottom preserve-3d"
          >
            <div
              className="absolute inset-0 rounded-t-[28px] 
      bg-[linear-gradient(135deg,#ff4e78,#d4145a)]
      shadow-[0_30px_60px_rgba(0,0,0,0.55)]"
            />

            {/* glossy highlight */}
            <div
              className="absolute top-2 left-3 right-3 h-6 
      bg-white/25 rounded-full blur-md"
            />
          </motion.div>

          {/* 📦 BOX BODY */}
          <div
            className="absolute inset-0 preserve-3d rounded-[28px]
    bg-[linear-gradient(135deg,#ff5f8a,#ff2f6f)]
    shadow-[0_60px_120px_rgba(0,0,0,0.6)]"
          >
            {/* inner depth */}
            <div
              className="absolute inset-4 rounded-2xl 
      bg-[linear-gradient(180deg,#b3003c,#7a0026)] opacity-70"
            />

            {/* side depth */}
            <div
              className="absolute top-4 right-0 w-4 h-[90%] 
      bg-black/30 rounded-r-2xl blur-[1px]"
            />

            {/* 🎀 RIBBON */}
            <div
              className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-5 
      bg-[linear-gradient(180deg,#ffd86f,#ffb347)]
      shadow-[0_0_25px_rgba(255,215,100,0.9)]"
            />

            <div
              className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-5 
      bg-[linear-gradient(90deg,#ffd86f,#ffb347)]
      shadow-[0_0_25px_rgba(255,215,100,0.9)]"
            />

            {!open && (
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-white text-lg font-semibold tracking-wide drop-shadow-xl">
                  🎁 Tap gently…
                  <br /> Something special awaits 💖
                </p>
              </div>
            )}
          </div>

          {/* 🌑 SHADOW */}
          <div
            className="absolute -bottom-8 left-1/2 -translate-x-1/2 
    w-60 h-8 bg-black/40 blur-3xl rounded-full"
          />
        </div>
      </div>
    </div>
  );
}

export default GiftReveal;
