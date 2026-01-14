import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

function HeartButton({ onClick }) {
  const [showText, setShowText] = useState("Happy Birthday My Love");
  const [isFilled, setIsFilled] = useState(false);
  const [startBeating, setStartBeating] = useState(false);

  useEffect(() => {
    // 8s drawing (slow) + fill start
    const timer = setTimeout(() => {
      setIsFilled(true);
    }, 7000);

    // Click me total 13s baad aayega aur beating start hogi
    const textTimer = setTimeout(() => {
      setShowText("Click Me ❤️");
      setStartBeating(true);
    }, 13000);

    return () => {
      clearTimeout(timer);
      clearTimeout(textTimer);
    };
  }, []);

  return (
    <div
      className="flex flex-col items-center justify-center cursor-pointer"
      onClick={() => {
        if (startBeating) {
          onClick();
        } else {
          alert("Yaar ruk bhi jao, abhi time nahi hua ❤️");
        }
      }}
    >
      <motion.div
        className="relative flex items-center justify-center w-100 h-100"
        animate={
          startBeating
            ? {
                scale: [1, 1.08, 1],
              }
            : {}
        }
        transition={{
          duration: 0.75,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <svg
          viewBox="0 0 200 200"
          className="absolute w-full h-full drop-shadow-[0_0_30px_rgba(255,0,0,0.3)]"
        >
          <defs>
            <radialGradient id="heartGradient" cx="30%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#ff7b7f" />
              <stop offset="100%" stopColor="#b91d1d" />
            </radialGradient>
          </defs>

          <motion.path
            d="M100 60 C 100 20, 180 20, 180 80 C 180 130, 100 180, 100 180 C 100 180, 20 130, 20 80 C 20 20, 100 20, 100 60"
            strokeWidth="4"
            strokeLinecap="round"
            initial={{ pathLength: 0, stroke: "#F4C2C2" }}
            animate={{
              pathLength: 1,
              // 10% intervals par color change (Baby Pink -> Deep Pink -> Red -> Transparent)
              stroke: [
                "#F4C2C2", // 0%
                "#fbcfe8", // 10%
                "#f9a8d4", // 20%
                "#f472b6", // 30%
                "#ec4899", // 40%
                "#db2777", // 50%
                "#be185d", // 60%
                "#9d174d", // 70%
                "#b91c1c", // 80%
                "#ef4444", // 90%
                "rgba(255,0,0,0)", // 100% (Border vanished)
              ],
            }}
            transition={{
              duration: 7.5, // Total drawing time
              ease: "linear",
              times: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8],
            }}
            fill={isFilled ? "url(#heartGradient)" : "transparent"}
            style={{
              transition: "fill 1.5s ease-in-out",
              filter: isFilled
                ? "drop-shadow(0 0 25px rgba(255,0,0,0.5))"
                : "none",
            }}
          />
        </svg>

        {isFilled && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="z-10 text-white font-bold text-3xl text-center px-8 italic drop-shadow-lg select-none"
          >
            {showText}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}

export default HeartButton;
