import React from 'react';
import logImage from "../assets/2150063142.jpg";
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import GoogleSignIn from '../components/GoogleSignIn';


console.log('Login page is rendering.....');
const floatingEmojis = ['😀', '❤️', '👍', '😊', '💬'];


const LoginPage = () => {

  const [emojis, setEmojis] = useState([]);
  


useEffect(() => {
  let interval;
  if (emojis.length < 50) {  // Prevent too many emojis
      interval = setInterval(() => {
          setEmojis((prev) => [
              ...prev,
              {
                  id: Math.random(),
                  emoji: floatingEmojis[Math.floor(Math.random() * floatingEmojis.length)],
                  x: Math.random() * 100,
                  duration: Math.random() * 2 + 2,
                  yEnd: -100
              }
          ]);
      }, 1000);
  }

  return () => clearInterval(interval);
}, [emojis]); // Only re-run when emojis change 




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
          
            <GoogleSignIn/>
          </span>
        </motion.div>
      </div>
    </div>
 
    </>
  );
};

export default LoginPage;