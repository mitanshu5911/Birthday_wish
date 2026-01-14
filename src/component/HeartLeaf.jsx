import { motion } from "framer-motion";

export default function HeartLeaf({ text, onDrop }) {
  return (
    <motion.div
      whileHover={{ scale: 1.2 }}
      onClick={() =>
        onDrop({
          text,
          x: Math.random() * 200 - 100,
        })
      }
      className="cursor-pointer"
    >
      <div className="relative w-10 h-10 bg-red-500 rotate-45 rounded-xl shadow-lg">
        <div className="absolute w-10 h-10 bg-red-500 rounded-full -top-5 left-0"></div>
        <div className="absolute w-10 h-10 bg-red-500 rounded-full top-0 -left-5"></div>
      </div>
    </motion.div>
  );
}
