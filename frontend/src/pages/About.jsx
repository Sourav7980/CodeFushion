import React from "react";
import Navbar from "../components/navbar";
import codeImg from "../images/about.png"; // <-- Add your image here

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-[#1a1a1a] to-black text-gray-200 relative overflow-hidden">
      
      {/* Glow Effects */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-600/20 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-gray-500/20 rounded-full blur-3xl opacity-30"></div>

      <Navbar />

      {/* MAIN CONTENT WRAPPER */}
      <div className="px-[100px] py-[60px] flex flex-col lg:flex-row items-center gap-12">
        
        {/* LEFT SIDE — TEXT */}
        <div className="flex-1">
          <h1 className="text-4xl font-extrabold mb-6 text-yellow-400 drop-shadow-lg tracking-wide">
            About Code Fusion ⚡
          </h1>

          <p className="text-gray-300 leading-relaxed text-lg max-w-3xl">
            Welcome to <span className="text-yellow-400 font-semibold">Code Fusion</span>,
            a modern coding platform designed by passionate young developers.  
            Our mission is to make coding simple, visually appealing, and  
            enjoyable for students and developers.
          </p>

          <p className="text-gray-300 mt-4 leading-relaxed text-lg max-w-3xl">
            Built with <span className="text-yellow-300 font-semibold">React.js</span> and 
            <span className="text-yellow-300 font-semibold"> Tailwind CSS</span>,  
            Code Fusion provides an elegant interface to create, edit, and manage  
            different coding projects easily.
          </p>

          {/* Vision Section */}
          <div className="mt-10">
            <h2 className="text-2xl font-bold text-yellow-400 mb-4 border-b border-yellow-500/30 pb-2">
              🌟 Our Vision
            </h2>

            <ul className="list-disc list-inside text-gray-300 space-y-3 text-lg">
              <li>Empower students with interactive coding tools.</li>
              <li>Encourage creativity through project-based learning.</li>
              <li>Make programming accessible and enjoyable.</li>
            </ul>
          </div>

          {/* Highlight Box */}
          <div className="mt-12 p-6 bg-black/40 border border-yellow-500/20 rounded-xl shadow-lg max-w-3xl">
            <h3 className="text-xl font-bold text-yellow-300 mb-2">
              Why Choose Code Fusion?
            </h3>
            <p className="text-gray-300 text-md leading-relaxed">
              Because it brings together simplicity, design, and powerful tools  
              to help you build projects faster and with confidence.
            </p>
          </div>
        </div>

        {/* RIGHT SIDE — IMAGE */}
        <div className="flex-1 flex justify-center items-center">
          <img
            src={codeImg}
            alt="Coding Illustration"
            className="w-full max-w-md rounded-xl shadow-lg border border-yellow-500/20 hover:scale-105 transition duration-300"
          />
        </div>

      </div>
    </div>
  );
};

export default About;
