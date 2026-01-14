import { motion } from "framer-motion";

export default function FallingHeart({ text, x }) {
  return (
    <motion.div
      initial={{ y: 0, opacity: 1 }}
      animate={{ y: 400, opacity: 0 }}
      transition={{ duration: 3, ease: "easeIn" }}
      style={{ left: `50%`, marginLeft: x }}
      className="absolute top-32"
    >
      <div className="relative w-14 h-14 bg-pink-500 rotate-45 rounded-xl shadow-xl flex items-center justify-center">
        <div className="absolute w-14 h-14 bg-pink-500 rounded-full -top-7 left-0"></div>
        <div className="absolute w-14 h-14 bg-pink-500 rounded-full top-0 -left-7"></div>

        <span className="-rotate-45 text-white text-xs font-bold text-center px-1">
          {text}
        </span>
      </div>
    </motion.div>
  );
}
