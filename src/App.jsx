import React from "react";
import Home from "./pages/Home";
import { Route, Routes } from "react-router-dom";
import BirthdayCard from "./pages/BirthdayCard";
import Chatgpt from "./pages/Chatgpt";
import GiftReveal from "./pages/giftReveal";
import Letter from "./component/Letter";

function App() {
  return (
  
  <div className="bg-linear-to-br from-pink-400 via-red-400 to-red-600">
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/birthday-card" element={<BirthdayCard/>}/>
        <Route path="/chatGpt" element={<Chatgpt/>}/>
        <Route path="/giftBox" element={<GiftReveal/>}/>
        {/* <Route path="/letter" element={<Letter/>} /> */}
      </Routes>
  </div>
    
  );
}

export default App;
