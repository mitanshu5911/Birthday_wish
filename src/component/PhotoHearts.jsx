import React, { useEffect, useState } from "react";

 import Img1 from "../assets/Both/Img1.jpg";
 import Img2 from "../assets/Both/Img2.jpg";
import Img3 from "../assets/Both/Img3.jpg";
 import Img4 from "../assets/Both/Img4.jpg";
 import Img5 from "../assets/Both/Img5.jpg";
import Img6 from "../assets/Both/Img6.jpg";
import Img7 from "../assets/Both/Img7.jpg";
import Img8 from "../assets/Both/Img8.jpg";
import Img9 from "../assets/Both/Img9.jpg";
import Img10 from "../assets/Both/Img10.jpg";
import Img12 from "../assets/Both/Img12.jpg";
import Img13 from "../assets/Both/Img13.jpg";
import Img14 from "../assets/Both/Img14.jpg";
import Img15 from "../assets/Both/Img15.jpg";
import Img16 from "../assets/Both/Img16.jpg";
import Img17 from "../assets/Both/Img17.jpg";
import Img18 from "../assets/Both/Img18.jpg";
import Img19 from "../assets/Both/Img19.jpg";
import Img20 from "../assets/Both/Img20.jpg";
import Img21 from "../assets/Both/Img21.jpg";
import Img22 from "../assets/Both/Img22.jpg";



 const images = [Img1, Img2, Img3, Img4, Img5, Img6, Img7, Img8, Img9,Img10,Img12,
  Img13, Img14, Img15, Img16, Img17, Img18, Img19, Img20, Img21, Img22
 ];




function PhotoHearts({ onAllImagesDone }) {
  const [hearts, setHearts] = useState([]);
  const [imgIndex, setImgIndex] = useState(0);

  useEffect(() => {
    if (imgIndex >= images.length) {
      onAllImagesDone?.();
      return;
    }

    // ❤️ every 900ms new heart
    const interval = setInterval(() => {
      const id = Date.now();

      setHearts((prev) => [
        ...prev,
        {
          id,
          img: images[imgIndex],
          left: Math.random() * 65 , // random position
          size: Math.random() * 60 + 140,
        },
      ]);

      setImgIndex((prev) => prev + 1);

    
      setTimeout(() => {
        setHearts((prev) => prev.filter((h) => h.id !== id));
      }, 5000);
    }, 900);

    return () => clearInterval(interval);
  }, [imgIndex, onAllImagesDone]);

  return (
    <>
      {/* 🔥 CSS IN SAME FILE */}
      <style>{`
        @keyframes heartFloat {
          0% {
            transform: translateY(40px) scale(0.6);
            opacity: 0;
          }
          20% {
            opacity: 1;
          }
          100% {
            transform: translateY(-140px) scale(1);
            opacity: 0;
          }
        }
        .heart-anim {
          position: absolute;
          animation: heartFloat 5s ease-in-out forwards;
          pointer-events: none;
        }
      `}</style>

      <div className="fixed inset-0 z-[99999] overflow-hidden pointer-events-none">
        {hearts.map((heart) => (
          <div
            key={heart.id}
            className="heart-anim"
            style={{
              left: `${heart.left}%`,
              bottom: "10%",
              width: heart.size,
            }}
          >
            <svg viewBox="0 0 512 512" className="w-full drop-shadow-2xl">
              <defs>
                <clipPath id={`heart-${heart.id}`}>
                  <path d="
                    M256 464
                    C256 464 32 288 32 160
                    C32 64 128 32 192 96
                    C224 128 256 160 256 160
                    C256 160 288 128 320 96
                    C384 32 480 64 480 160
                    C480 288 256 464 256 464 Z
                  " />
                </clipPath>
              </defs>

              <image
                href={heart.img}
                width="512"
                height="512"
                clipPath={`url(#heart-${heart.id})`}
                preserveAspectRatio="xMidYMid slice"
              />

              <path
                d="
                  M256 464
                  C256 464 32 288 32 160
                  C32 64 128 32 192 96
                  C224 128 256 160 256 160
                  C256 160 288 128 320 96
                  C384 32 480 64 480 160
                  C480 288 256 464 256 464 Z
                "
                fill="none"
                stroke="white"
                strokeWidth="8"
              />
            </svg>
          </div>
        ))}
      </div>
    </>
  );
}

export default PhotoHearts;
