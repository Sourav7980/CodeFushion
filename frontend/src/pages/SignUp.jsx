import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from "../images/logo.png";
import { api_base_url } from "../helper";

const SignUp = () => {
  const [username, setUsername] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const submitForm = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch(api_base_url + "/signUp", {
        mode: "cors",
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username,
          name,
          email,
          password: pwd
        })
      });

      const data = await res.json();

      if (data.success) {
        alert("Account created successfully");
        navigate("/login");
      } else {
        setError(data.message);
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="w-screen min-h-screen flex items-center justify-center bg-cover bg-center relative px-4"
      style={{
        backgroundImage:
          "url('https://wallpaperaccess.com/full/3239444.jpg')",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      <div className="relative w-full max-w-md bg-white/5 border border-gray-700 
        backdrop-blur-xl rounded-2xl shadow-2xl p-8">

        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img className="w-24 drop-shadow-md" src={logo} alt="Logo" />
        </div>

        {/* Title */}
        <h2 className="text-3xl font-bold text-center text-yellow-400 mb-6 tracking-wide">
          Create Your Account
        </h2>

        {/* Form */}
        <form onSubmit={submitForm} className="space-y-4">

          <div>
            <input
              required
              onChange={(e) => setUsername(e.target.value)}
              value={username}
              type="text"
              placeholder="Username"
              className="w-full px-4 py-3 rounded-lg bg-black/40 text-gray-200 
              placeholder-gray-400 border border-gray-700 
              focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 
              outline-none transition"
            />
          </div>

          <div>
            <input
              required
              onChange={(e) => setName(e.target.value)}
              value={name}
              type="text"
              placeholder="Full Name"
              className="w-full px-4 py-3 rounded-lg bg-black/40 text-gray-200 
              placeholder-gray-400 border border-gray-700 
              focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 
              outline-none transition"
            />
          </div>

          <div>
            <input
              required
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              type="email"
              placeholder="Email"
              className="w-full px-4 py-3 rounded-lg bg-black/40 text-gray-200 
              placeholder-gray-400 border border-gray-700 
              focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 
              outline-none transition"
            />
          </div>

          <div>
            <input
              required
              onChange={(e) => setPwd(e.target.value)}
              value={pwd}
              type="password"
              placeholder="Password"
              className="w-full px-4 py-3 rounded-lg bg-black/40 text-gray-200 
              placeholder-gray-400 border border-gray-700 
              focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 
              outline-none transition"
            />
          </div>

          <p className="text-gray-300 text-sm">
            Already have an account?{" "}
            <Link to="/login" className="text-yellow-400 hover:underline">
              Login
            </Link>
          </p>

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <button
            disabled={loading}
            className="w-full py-3 mt-4 rounded-lg font-semibold shadow-xl
            bg-yellow-500 text-black
            hover:bg-yellow-400 hover:scale-105 transform transition-all duration-300"
          >
            {loading ? "Creating account..." : "Sign Up"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
