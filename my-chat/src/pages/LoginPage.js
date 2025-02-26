import React from 'react';
import logImage from "../assets/2150063142.jpg";
import {GoogleLogin} from '@react-oauth/google';
import {useNavigate} from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';


const floatingEmojis = ['😀', '❤️', '👍', '😊', '💬'];

const LoginPage = () => {
  const navigate = useNavigate();
  const [emojis, setEmojis] = useState([]);

  const handlelogin =async (credentialResponse)=>{
    try{
      const {credential} = credentialResponse;
      const {data} = await axios.post("http://localhost:8080/auth/google",{token:credential});

      //save jwt token
      localStorage.setItem("authToken",data.authToken);
      console.log("User Data:", data.user);
      navigate("/home");
    }catch(err){
       console.error("Login Failed",err);
    }
    
  }
  
  useEffect(() => {
    const interval = setInterval(() => {
      setEmojis((prev) => [
        ...prev,
        {
          id: Math.random(),
          emoji: floatingEmojis[Math.floor(Math.random() * floatingEmojis.length)],
          x: Math.random() * 100, // Random horizontal position across the entire screen
          duration: Math.random() * 2 + 2, // Random duration between 2-4 seconds
          yEnd: -100 // Emojis move all the way to the top
        }
      ]);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
    <div className="container-fluid login-page">
      {/* Floating Emojis */}
      <div className="floating-emojis">
        {emojis.map(({ id, emoji, x, duration, yEnd }) => (
          <motion.div
            key={id}
            className="emoji"
            style={{ left: `${x}%` }}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: yEnd }}
            exit={{ opacity: 0 }}
            transition={{ duration, ease: 'easeOut' }}
            onAnimationComplete={() => setEmojis((prev) => prev.filter((e) => e.id !== id))}
          >
            {emoji}
          </motion.div>
        ))}
      </div>

      <div className="row vh-100 align-items-center">
        {/* Left Section (Desktop: Image & Text, Mobile: Hidden Image) */}
        <motion.div 
  className="col-lg-7 position-relative left-section" 
  initial={{ opacity: 0, y: -20 }} 
  animate={{ opacity: 1, y: 0 }} 
  transition={{ duration: 0.8 }}
>
  {/* Image */}
  <div className="image-container">
    <img src={logImage} alt="Login" className="login-image" />
  </div>

  {/* Welcome Text */}
  <div className="overlay-text">
    <h1 className="title">Welcome to the Chat Application</h1>
    <p className="subtitle">Connect and chat with your friends in real-time!</p>
  </div>
</motion.div>

        {/* Right Section (Sign Up & Animations) */}
        <motion.div className="col-lg-5 text-center p-4" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
        <div className="mobile-overlay-text">
    <h1 className="title">Welcome to the Chat Application</h1>
    <p className="subtitle">Connect and chat with your friends in real-time!</p>
  </div>
          <h2 className="signup-title">Sign Up using Google</h2>

          <span className="signup-button">
            <GoogleLogin
             onSuccess={handlelogin}
              onError={()=>console.log("Login Failed")}
            />
          </span>
        </motion.div>
      </div>
    </div>
 
    </>
  );
};

export default LoginPage;