import React, { useState, useEffect } from 'react'
import { useNavigate } from "react-router-dom";
import HeartRain from '../component/HeartRain'
import ClickHeart from '../component/ClickHeart'

const BirthdayCard = () => {
  const [slideUp, setSlideUp] = useState(false);
  const navigate = useNavigate();

  // 👉 animation khatam hone ke baad navigate
  useEffect(() => {
    if (slideUp) {
      const timer = setTimeout(() => {
        navigate("/chatGpt"); // 👈 yaha apna next page route
      }, 1100); // animation duration se thoda kam / equal

      return () => clearTimeout(timer);
    }
  }, [slideUp, navigate]);

  return (
    <div
      className={`
        relative h-screen w-full
        bg-linear-to-br from-pink-400 via-red-400 to-red-600
        flex items-center justify-center overflow-hidden
        transition-all duration-[1000ms] ease-in
        ${slideUp ? "-translate-y-[120vh] scale-105 blur-sm" : "translate-y-0"}
      `}
    >
      <HeartRain count={200} />

      <div className="z-10">
        <ClickHeart onAllMessagesDone={() => setSlideUp(true)} />
      </div>
    </div>
  );
};

export default BirthdayCard;
