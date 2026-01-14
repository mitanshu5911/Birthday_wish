import React, { useState, useMemo, useCallback, useRef, useEffect } from "react";


import Img1 from '../assets/Single/Img1.jpg'
import Img2 from '../assets/Single/Img2.jpg'
import Img3 from '../assets/Single/Img3.jpg'
import Img4 from '../assets/Single/Img4.jpg'
import Img5 from '../assets/Single/Img5.jpg'
import Img6 from '../assets/Single/Img6.jpg'
import Img7 from '../assets/Single/Img7.jpg'
import Img8 from '../assets/Single/Img8.jpg'
import Img9 from '../assets/Single/Img9.jpg'
import Img10 from '../assets/Single/Img10.jpg'
import Img11 from '../assets/Single/Img11.jpg'
import Img12 from '../assets/Single/Img12.jpg'
import Img13 from '../assets/Single/Img13.jpg'
import Img14 from '../assets/Single/Img14.jpg'
import Img15 from '../assets/Single/Img15.jpg'
import Img16 from '../assets/Single/Img16.jpg'
import Img17 from '../assets/Single/Img17.jpg'
import Img18 from '../assets/Single/Img18.jpg'
import Img19 from '../assets/Single/Img19.jpg'
import Img20 from '../assets/Single/Img20.jpg'
import Img21 from '../assets/Single/Img21.jpg'
import Img22 from '../assets/Single/Img22.jpg'
import Img23 from '../assets/Single/Img23.jpg'
import Img24 from '../assets/Single/Img24.jpg'














const generateId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

const ClickHeart = ({ onAllMessagesDone }) => {
  const [clicks, setClicks] = useState([]);
  const [unseenContent, setUnseenContent] = useState([]);
  const pressTimer = useRef(null);

  const initialContent = useMemo(() => [
    { type: "image", value: Img1 },
    { type: "image", value: Img2 },
    { type: "image", value: Img3 },
    { type: "image", value: Img4 },
    { type: "image", value: Img5 },
    { type: "image", value: Img6 },
    { type: "image", value: Img7 },
    { type: "image", value: Img8 },
    { type: "image", value: Img9 },
    { type: "image", value: Img10 },
    { type: "image", value: Img11 },
    { type: "image", value: Img12 },
    { type: "image", value: Img13 },
    { type: "image", value: Img14 },
    { type: "image", value: Img15 },
    { type: "image", value: Img16 },
    { type: "image", value: Img17 },
    { type: "image", value: Img18 },
    { type: "image", value: Img19 },
    { type: "image", value: Img20 },
    { type: "image", value: Img21 },
    { type: "image", value: Img22 },
    { type: "image", value: Img23 },
    { type: "image", value: Img24 },
    { type: "text", value: "Tum meri har muskurahat ki wajah ho 😊", bg: "#F50057" },
{ type: "text", value: "My heart beats only for you 💓", bg: "#D81B60" },
{ type: "text", value: "Tumhare bina sab adhoora sa lagta hai 🌙", bg: "#8E24AA" },
{ type: "text", value: "You are my forever and always ♾️", bg: "#C2185B" },
{ type: "text", value: "Tum meri zindagi ka sabse khoobsurat hissa ho 🌸", bg: "#EC407A" },
{ type: "text", value: "With you, every moment feels magical ✨", bg: "#AB47BC" },
{ type: "text", value: "Tum ho toh sab kuch perfect lagta hai 💫", bg: "#E53935" },
{ type: "text", value: "My favorite place is right next to you 🤍", bg: "#FF5252" },
{ type: "text", value: "Tum meri duaon ka sabse pyara jawaab ho 🙏", bg: "#9C27B0" },
{ type: "text", value: "Forever starts and ends with you 💞", bg: "#FF4081" },

  ], []);

  useEffect(() => {
    setUnseenContent(initialContent);
  }, [initialContent]);

  const triggerHeart = useCallback((x, y) => {
    if (unseenContent.length === 0) {
      onAllMessagesDone?.();
      return;
    }

    const index = Math.floor(Math.random() * unseenContent.length);
    const selected = unseenContent[index];
    
    setUnseenContent((prev) => prev.filter((_, i) => i !== index));

    const id = generateId();
    setClicks((prev) => [
      ...prev,
      { id, x, y, content: selected, rotation: Math.random() * 30 - 15 },
    ]);

    setTimeout(() => {
      setClicks((prev) => prev.filter((c) => c.id !== id));
    }, 2600);
  }, [unseenContent, onAllMessagesDone]);

  const handleTouchStart = (e) => {
    const t = e.touches[0];
    const x = t.pageX;
    const y = t.pageY;
    triggerHeart(x, y);
    pressTimer.current = setInterval(() => {
      triggerHeart(x + (Math.random() * 50 - 25), y + (Math.random() * 50 - 25));
    }, 350);
  };

  const handleTouchEnd = () => { if (pressTimer.current) clearInterval(pressTimer.current); };

  return (
    <div
      className="fixed inset-0 z-[9999] overflow-hidden"
      style={{ width: "100vw", height: "100vh", touchAction: "none", background: "transparent" }}
      onClick={(e) => { if (!("ontouchstart" in window)) triggerHeart(e.pageX, e.pageY); }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchMove={(e) => e.preventDefault()}
    >
      <style>{`
        @keyframes heartPop {
          0% { transform: scale(0) translateY(0); opacity: 0; }
          15% { transform: scale(1.2) translateY(-30px); opacity: 1; }
          80% { transform: scale(1) translateY(-150px); opacity: 1; }
          100% { transform: scale(0.8) translateY(-300px); opacity: 0; }
        }
        .heart-container {
          position: absolute;
          pointer-events: none;
          animation: heartPop 2.6s ease-out forwards;
        }
      `}</style>

      {clicks.map((click) => {
        const isImage = click.content.type === "image";
        const cid = `clip-${click.id}`;

        return (
          <div
            key={click.id}
            className="heart-container"
            style={{ left: click.x, top: click.y }}
          >
            <div 
              style={{ 
                transform: `translate(-50%, -50%) rotate(${click.rotation}deg)`,
                width: isImage ? '200px' : '200px', // Bada dil for images
                height: isImage ? '200px' : '200px'
              }}
              className="relative flex items-center justify-center transition-all duration-300"
            >
              {/* SVG Definition for Clipping */}
              <svg width="0" height="0" style={{ position: 'absolute' }}>
                <defs>
                  <clipPath id={cid} clipPathUnits="objectBoundingBox">
                    <path d="M0.5,0.88 L0.44,0.826 C0.225,0.63,0.083,0.504,0.083,0.348 C0.083,0.222,0.183,0.123,0.31,0.123 C0.381,0.123,0.45,0.156,0.495,0.208 C0.54,0.156,0.608,0.123,0.68,0.123 C0.806,0.123,0.906,0.222,0.906,0.348 C0.906,0.504,0.765,0.63,0.55,0.826 L0.5,0.88 Z" />
                  </clipPath>
                </defs>
              </svg>

              {/* The Visual Heart Shape */}
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{
                  backgroundColor: isImage ? "transparent" : (click.content.bg || "#FF4D6D"),
                  clipPath: `url(#${cid})`,
                  WebkitClipPath: `url(#${cid})`, // Safari support
                  boxShadow: "0 10px 20px rgba(0,0,0,0.2)"
                }}
              >
                {isImage ? (
                  <img
                    src={click.content.value}
                    alt="love"
                    className="w-full h-full object-cover"
                    onLoad={(e) => e.target.style.opacity = 1}
                    style={{ opacity: 1 }}
                  />
                ) : (
                  <p className="text-white font-bold text-center text-[18px] md:text-xs px-2 leading-tight">
                    {click.content.value}
                  </p>
                )}
              </div>
              
              {/* Optional: Simple SVG Border for better visibility */}
              <svg viewBox="0 0 24 24" className="absolute inset-0 w-full h-full fill-none">
                 <path 
                  d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                  stroke={isImage ? "white" : "none"}
                  strokeWidth="0.5"
                />
              </svg>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ClickHeart;