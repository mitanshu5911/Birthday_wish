import React, { useEffect, useState } from 'react'
import PhotoHearts from '../component/PhotoHearts'
import { useNavigate } from 'react-router-dom'

function Chatgpt() {
  const text = "Show me the girl who makes my heart smile… 💖"
  // const text = "."
  const navigate = useNavigate();
  const [value, setValue] = useState("")
  const [index, setIndex] = useState(0)
  const [showPhotos, setShowPhotos] = useState(false)
  const [typingDone, setTypingDone] = useState(false)

  useEffect(() => {
    if (index < text.length) {
      const delay =
        text[index] === "." ? 400 :
        text[index] === "…" ? 600 :
        110

      const timeout = setTimeout(() => {
        setValue(prev => prev + text[index])
        setIndex(prev => prev + 1)
      }, delay)

      return () => clearTimeout(timeout)
    } else {
      setTypingDone(true)
    }
  }, [index])

  return (
    <div className="h-screen w-full bg-linear-to-br from-pink-400 via-red-400 to-red-600 flex items-center justify-center relative overflow-hidden">

      {showPhotos && <PhotoHearts  onAllImagesDone={() => navigate("/giftBox")}/>}

      <div className="bg-white/25 backdrop-blur-2xl p-8 rounded-3xl text-center text-white w-[90%] max-w-[420px] z-10 shadow-2xl">

        <h1 className="text-4xl font-bold mb-2">ChatGPT</h1>

        <p className="text-base mb-6 opacity-90">
          Hor pucho tum kya puchna chahta ho 💭
        </p>

        <div className="flex gap-2 items-center">
          <div className="flex-1 px-4 py-3 rounded-xl bg-white text-black flex items-center">
            <span>{value}</span>
            {!typingDone}
          </div>

          <button
            disabled={!typingDone}
            onClick={() => setShowPhotos(true)}
            className={`px-5 py-3 rounded-xl font-semibold transition-all duration-300
              ${typingDone
                ? "bg-red-500 hover:bg-red-600 scale-105 shadow-lg animate-pulse"
                : "bg-gray-400 cursor-not-allowed"}
            `}
          >
            Send ❤️
          </button>
        </div>

      </div>
    </div>
  )
}

export default Chatgpt
