import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../images/logo.png";

const quotes = [
  "Transform your ideas into powerful code 💡",
  "Every line of code is a step toward innovation 🚀",
  "Design. Develop. Deliver. Excellence in every keystroke ⚡",
  "Building the future, one commit at a time 💻",
  "Creativity meets logic — welcome to your coding journey 🧠",
  "Innovation starts with a single function call 🔥",
  "Think deeply. Code smartly. Build boldly 🌍"
];

const Landing = () => {
  const [currentQuote, setCurrentQuote] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center 
      text-white relative overflow-hidden"
      style={{
        backgroundImage: `
          linear-gradient(rgba(0,0,0,0.70), rgba(0,0,0,0.85)),
          url('https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2000')
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >

      {/* Top Navigation */}
      <div className="absolute top-0 left-0 w-full flex justify-between items-center 
          px-8 py-4 backdrop-blur-md bg-black/40 border-b border-gray-700">
        
        <div className="flex items-center gap-3">
          <img src={logo} alt="logo" className="w-[120px]" />
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => navigate("/login")}
            className="px-5 py-1.5 rounded-full 
              bg-yellow-500 text-black font-semibold 
              hover:bg-yellow-400 transition-all duration-200"
          >
            Login
          </button>

          <button
            onClick={() => navigate("/signUp")}
            className="px-5 py-1.5 rounded-full 
              border border-yellow-500 text-yellow-400 
              hover:bg-yellow-500 hover:text-black 
              transition-all duration-200 font-semibold"
          >
            Sign Up
          </button>
        </div>
      </div>

      {/* Center Content */}
      <div className="text-center mt-16 px-6">
        <h1 className="text-5xl font-extrabold mb-6 
          bg-gradient-to-r from-yellow-400 to-yellow-200 
          bg-clip-text text-transparent drop-shadow-lg">
          Welcome to CODE FUSION ⚡
        </h1>

        <p className="text-xl text-gray-300 italic 
          transition-all duration-700 ease-in-out">
          {quotes[currentQuote]}
        </p>

        <div className="mt-12">
          <button
            onClick={() => navigate("/login")}
            className="px-10 py-3 text-lg rounded-xl font-semibold
              bg-yellow-500 text-black shadow-xl
              hover:bg-yellow-400 hover:scale-110 
              hover:shadow-[0_0_25px_rgba(255,255,0,0.5)]
              transform transition-all duration-300"
          >
            🚀 Get Started
          </button>
        </div>
      </div>

      {/* Glow Effects */}
      <div className="absolute w-[450px] h-[450px] 
        bg-yellow-500/20 rounded-full blur-3xl top-[20%] left-[10%]" />

      <div className="absolute w-[350px] h-[350px] 
        bg-gray-700/30 rounded-full blur-3xl bottom-[10%] right-[15%]" />
    </div>
  );
};

export default Landing;
