/*C:\Users\Lenovo\Downloads\Anistream\client\src\pages\Auth.jsx*/
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { setUser } from '../redux/userSlice';
import { useNavigate } from 'react-router-dom';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(false); // Default to Signup
  const [isSub, setIsSub] = useState(false); 
  const [Fullname, setfullname] = useState("");
  const [Email, setEmail] = useState("");
  const [Password, setPassword] = useState("");
  const [opacity, setOpacity] = useState(0);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const API_END_POINT = "http://localhost:8080/api/v1";

  useEffect(() => {
    const t = setTimeout(() => setOpacity(1), 1000);
    return () => clearTimeout(t);
  }, []);

  const pageStyle = { margin: 0, padding: 0, overflowX: "hidden" };
  const containerStyle = {
    width: "100vw",
    height: "100vh",
    position: "relative",
    overflow: "hidden",
  };
  const imageStyle = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  };
  const formContainerStyle = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%,-50%)",
    backgroundColor: "rgba(0,0,0,0.85)", // Slightly darker background for better contrast
    padding: "70px",
    borderRadius: "10px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    opacity,
    transition: "opacity 2s ease-in-out",
  };
  
  // CHANGED: Made inputs dark grey (#333) with white text
  const inputStyle = {
    margin: "10px -10px",
    padding: "10px",
    width: "270px",
    height: "60px",
    borderRadius: "5px",
    border: "none",
    outline: "none",
    fontSize: "18px",
    backgroundColor: "#333333", // Dark Grey background
    color: "white",             // White text
    opacity: "100%",            // Full opacity for readability
  };

  // CHANGED: Button background is now strictly black
  const inputstyle1 = {
    padding: "2px",
    width: "270px",
    height: "50px",
    borderRadius: "5px",
    border: "1px solid blueviolet",
    outline: "none",
    fontSize: "18px",
    backgroundColor: "black",   // Black background
    color: "blueviolet",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "all 0.3s ease-in-out",
  };

  const getInputData = async (e) => {
    e.preventDefault();
    try {
      if (isLogin) {
        const res = await axios.post(`${API_END_POINT}/login`, { email: Email, password: Password }, { withCredentials: true });
        alert(res.data.message);
        dispatch(setUser(res.data.user ?? res.data));
        navigate("/browse");
      } else {
        const res = await axios.post(`${API_END_POINT}/register`, { fullname: Fullname, email: Email, password: Password }, { withCredentials: true });
        alert(res.data.message);
        setIsLogin(true);
      }
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Something went wrong");
    }
    setfullname(""); setEmail(""); setPassword("");
  };

  return (
    <div style={pageStyle}>
      {/* Header for Auth Page */}
      <div className="absolute z-10 flex w-[100vw] items-center justify-between px-6 pt-4 bg-gradient-to-b from-black">
         {/* CHANGED: Text size increased to 7xl and color set to blue-violet */}
         <h1 className="text-7xl text-violet-600 font-bold tracking-wide">Anistream</h1>
      </div>

      <div style={containerStyle}>
        {/* Ensure 1372162.png is in the public folder */}
        <img src="/1372162.png" alt="No img" style={imageStyle} />
        <form onSubmit={getInputData} style={formContainerStyle}>
          
          {/* LOGIN FORM */}
          {!isSub && isLogin && (
            <>
              <h1 className="text-white text-4xl mb-8 font-medium self-start ml-4">Login</h1>
              <input value={Email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email" style={inputStyle} />
              <input value={Password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" style={inputStyle} />
              <button style={inputstyle1} className="mt-8"
                onMouseEnter={(e) => {
                   e.target.style.boxShadow = "0 0 10px #8b5cf6, 0 0 20px #8b5cf6, 0 0 40px #8b5cf6";
                   e.target.style.textShadow = "0 0 10px #8b5cf6, 0 0 20px #8b5cf6, 0 0 20px #8b5cf6";
                }}
                onMouseLeave={(e) => { e.target.style.boxShadow = "none"; e.target.style.textShadow = "none"; }}>
                Login
              </button>
              <p className="text-gray-400 pt-6 font-medium text-sm">
                New to Anistream?
                <span onClick={() => { setIsLogin(false); setIsSub(false); }} className="ml-2 text-white font-bold cursor-pointer hover:underline">Signup</span>
              </p>
            </>
          )}

          {/* SIGNUP FORM */}
          {!isSub && !isLogin && (
            <>
              <h1 className="text-white text-4xl mb-8 font-medium self-start ml-4">Signup</h1>
              <input value={Fullname} onChange={(e) => setfullname(e.target.value)} type="text" placeholder="Full Name" style={inputStyle} />
              <input value={Email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email" style={inputStyle} />
              <input value={Password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" style={inputStyle} />
              <button style={inputstyle1} className="mt-8"
                 onMouseEnter={(e) => {
                    e.target.style.boxShadow = "0 0 10px #8b5cf6, 0 0 20px #8b5cf6, 0 0 40px #8b5cf6";
                    e.target.style.textShadow = "0 0 10px #8b5cf6, 0 0 20px #8b5cf6, 0 0 20px #8b5cf6";
                 }}
                 onMouseLeave={(e) => { e.target.style.boxShadow = "none"; e.target.style.textShadow = "none"; }}>
                Signup
              </button>
              <p className="text-gray-400 pt-6 font-medium text-sm">
                Already have an account?
                <span onClick={() => { setIsLogin(true); setIsSub(false); }} className="ml-2 text-white font-bold cursor-pointer hover:underline">Login</span>
              </p>
            </>
          )}
        </form>
      </div>
    </div>
  );
};
export default Auth;