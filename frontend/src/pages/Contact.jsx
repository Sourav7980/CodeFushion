import React, { useState } from "react";
import Navbar from "../components/navbar";

const Contact = () => {
  const team = [
    { name: "Arijit Chatterjee", phone: "7718442671", email: "arijit@example.com" },
    { name: "Sneha Debnath", phone: "6289483643", email: "snehad@example.com" },
    { name: "Sourav Ghosh", phone: "7980110370", email: "sourav@example.com" },
    { name: "Sneha Ghosh", phone: "8017893003", email: "snehag@example.com" },
  ];

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for your feedback! We will get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-[#1a1a1a] to-black text-gray-200 relative overflow-hidden">
      
      {/* Glow Effects */}
      <div className="absolute top-24 left-10 w-80 h-80 bg-yellow-600/20 rounded-full blur-[100px] opacity-30"></div>
      <div className="absolute bottom-24 right-10 w-80 h-80 bg-gray-500/20 rounded-full blur-[100px] opacity-30"></div>

      <Navbar />

      <div className="px-[100px] py-[60px] relative z-10">

        {/* TITLE */}
        <h1 className="text-4xl font-extrabold mb-8 text-yellow-400 drop-shadow-lg tracking-wide">
          Contact Us 💬
        </h1>

        <p className="text-gray-300 text-lg mb-12 max-w-2xl leading-relaxed">
          We are a team of passionate young developers dedicated to building 
          beautiful and functional digital experiences.  
          Feel free to reach out anytime for collaboration, queries, or support.
        </p>

        {/* MAIN FLEX WRAPPER */}
        <div className="flex flex-col lg:flex-row gap-12">

          {/* LEFT SIDE — TEAM DETAILS */}
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-yellow-300 mb-6">
              📞 Our Team Members
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8">
              {team.map((member, index) => (
                <div
                  key={index}
                  className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 text-center border border-yellow-500/20 shadow-lg
                            hover:scale-105 hover:shadow-2xl transition-all duration-300"
                >
                  <h3 className="text-xl font-semibold text-yellow-300 mb-2">
                    {member.name}
                  </h3>

                  <p className="text-gray-300 text-md">📞 {member.phone}</p>
                  <p className="text-gray-300 text-md">✉️ {member.email}</p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE — FEEDBACK FORM */}
          <div className="flex-1">
            <div className="bg-white/5 backdrop-blur-xl border border-yellow-500/20 rounded-2xl p-8 shadow-xl">
              <h2 className="text-3xl font-bold text-yellow-300 mb-6 text-center">
                Send Us Feedback 📝
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Name Input */}
                <div>
                  <label className="block mb-2 text-gray-300">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full p-3 rounded-lg bg-black/40 border border-yellow-500/20 
                              text-gray-200 focus:border-yellow-400 focus:outline-none"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                {/* Email Input */}
                <div>
                  <label className="block mb-2 text-gray-300">Your Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full p-3 rounded-lg bg-black/40 border border-yellow-500/20 
                              text-gray-200 focus:border-yellow-400 focus:outline-none"
                    placeholder="Enter your email"
                    required
                  />
                </div>

                {/* Message Box */}
                <div>
                  <label className="block mb-2 text-gray-300">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className="w-full p-3 rounded-lg bg-black/40 border border-yellow-500/20 
                              text-gray-200 focus:border-yellow-400 focus:outline-none"
                    placeholder="Write your feedback..."
                    required
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-3 bg-yellow-500 hover:bg-yellow-400 text-black font-bold 
                            rounded-lg shadow-lg hover:shadow-yellow-500/30 transition-all duration-300"
                >
                  Submit Feedback
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};

export default Contact;
