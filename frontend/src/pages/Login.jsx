import React, { useState } from 'react';
import logo from "../images/logo.png";
import { Link, useNavigate } from 'react-router-dom';
import { api_base_url } from '../helper';

const Login = () => {
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const submitForm = (e) => {
    e.preventDefault();
    fetch(api_base_url + "/login", {
      mode: "cors",
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: email,
        password: pwd,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success === true) {
          localStorage.setItem("token", data.token);
          localStorage.setItem("isLoggedIn", true);
          localStorage.setItem("userId", data.userId);
          setTimeout(() => {
            window.location.href = "/home";
          }, 200);
        } else {
          setError(data.message);
        }
      });
  };

  return (
    <div
      className="w-screen min-h-screen flex items-center justify-center bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://wallpaperaccess.com/full/3239444.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      <div className="relative w-full max-w-md bg-white/5 border border-gray-700 
        backdrop-blur-xl rounded-2xl shadow-2xl p-8">

        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img className="w-24 drop-shadow-md" src={logo} alt="Logo" />
        </div>

        {/* Title */}
        <h2 className="text-3xl font-bold text-center text-yellow-400 mb-6 tracking-wide">
          Welcome Back
        </h2>

        {/* Form */}
        <form onSubmit={submitForm} className="space-y-5">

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
            Don&apos;t have an account?{" "}
            <Link to="/signUp" className="text-yellow-400 hover:underline">
              Sign Up
            </Link>
          </p>

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <button
            className="w-full py-3 rounded-lg font-semibold shadow-lg 
            bg-yellow-500 text-black 
            hover:bg-yellow-400 hover:scale-105 transform transition-all duration-300"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
