import React, { useEffect, useState } from "react";
import logo from "../images/logo.png";
import { Link, useNavigate } from "react-router-dom";
import Avatar from "react-avatar";
import { MdLightMode } from "react-icons/md";
import { IoGridOutline } from "react-icons/io5";
import { FiLogOut } from "react-icons/fi";
import { api_base_url } from "../helper";
import Login from "../pages/Login";
import SignUp from "../pages/signUp";

const NavBar = () => {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (!userId) return;

    fetch(api_base_url + "/getUserDetails", {
      mode: "cors",
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ userId }),
    })
      .then((res) => res.json())
      .then((result) => {
        if (result.success) {
          setData(result.user);
        } else {
          setError(result.message);
        }
      })
      .catch((err) => setError("Something went wrong: " + err.message));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userId");
    setData(null);
    navigate("/login");
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 w-full h-[55px] px-[30px] flex items-center justify-between
      backdrop-blur-lg bg-gradient-to-r from-black via-[#1a1a1a] to-black
      border-b border-yellow-500/20 shadow-md z-50 font-[Times_New_Roman]"
      >
        {/* Logo */}
        <div className="flex items-center">
          <Link to="/">
            <img
              className="w-[100px] cursor-pointer drop-shadow-xl"
              src={logo}
              alt="Logo"
            />
          </Link>
        </div>

        {/* Nav Links */}
        <div className="flex items-center gap-6 text-sm text-yellow-300 font-medium">
          <Link to="/home" className="hover:text-yellow-400 transition">
            Home
          </Link>
          <Link to="/about" className="hover:text-yellow-400 transition">
            About
          </Link>
          <Link to="/contact" className="hover:text-yellow-400 transition">
            Contact
          </Link>

          {/* Avatar or Login */}
          {data ? (
            <div className="relative">
              <Avatar
                onClick={() => setShowDropdown(!showDropdown)}
                name={data ? data.name : "User"}
                size="34"
                round={true}
                className="cursor-pointer border border-yellow-400/40 hover:border-yellow-400 transition"
              />

              {/* Dropdown */}
              {showDropdown && (
                <div className="absolute right-0 mt-2 w-[180px] rounded-xl bg-black/90 backdrop-blur-md shadow-lg 
                p-3 animate-fadeIn border border-yellow-600/20">
                  <div className="pb-2 mb-2 border-b border-yellow-500/30">
                    <h3 className="text-sm font-semibold text-yellow-300">
                      {data?.name}
                    </h3>
                  </div>

                  <button
                    className="flex items-center gap-2 w-full py-1 px-2 text-gray-300 
                    hover:text-yellow-300 hover:bg-yellow-500/10 rounded-md transition"
                  >
                    <MdLightMode /> Light Mode
                  </button>

                  <button
                    className="flex items-center gap-2 w-full py-1 px-2 text-gray-300 
                    hover:text-yellow-300 hover:bg-yellow-500/10 rounded-md transition"
                  >
                    <IoGridOutline /> Grid Layout
                  </button>

                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 w-full py-1 px-2 text-gray-300 
                    hover:text-red-400 hover:bg-yellow-500/10 rounded-md transition mt-2"
                  >
                    <FiLogOut /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex gap-4">
              <button
                onClick={() => setShowLogin(true)}
                className="px-4 py-1 rounded-lg bg-yellow-500 text-black font-semibold
                hover:bg-yellow-400 transition shadow-md"
              >
                Login
              </button>

              <button
                onClick={() => setShowSignUp(true)}
                className="px-4 py-1 rounded-lg bg-yellow-600 text-black font-semibold
                hover:bg-yellow-500 transition shadow-md"
              >
                Sign Up
              </button>
            </div>
          )}
        </div>

        {error && (
          <p className="text-red-500 absolute top-[60px] right-[20px]">
            {error}
          </p>
        )}
      </nav>

      {/* Modals */}
      {showLogin && <Login onClose={() => setShowLogin(false)} />}
      {showSignUp && <SignUp onClose={() => setShowSignUp(false)} />}
    </>
  );
};

export default NavBar;
