import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import HeartButton from '../component/HeartButton';

const Home = () => {
  const [clicked, setClicked] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (clicked) {

      const timer = setTimeout(() => {
        navigate('birthday-card'); 
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, [clicked, navigate]);

  return (
    <div className='h-screen w-full flex items-center justify-center bg-linear-to-br from-pink-400 via-red-400 to-red-600 overflow-hidden'>
      <AnimatePresence mode="wait">
        {!clicked ? (
          <motion.div
            key="button"
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.5 }}
          >
            <HeartButton onClick={() => setClicked(true)} />
          </motion.div>
        ) : (
          <motion.div
            key="magic"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-white text-4xl font-bold italic drop-shadow-lg">
              ❤️ Magic is starting...
            </h1>
            <motion.div 
              className="mt-4 flex justify-center"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 2.5 }}
            >
              <div className="h-1 bg-white/50 rounded-full w-48 overflow-hidden">
                <motion.div 
                   className="h-full bg-white"
                   initial={{ x: "-100%" }}
                   animate={{ x: "0%" }}
                   transition={{ duration: 2.5 }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Home;