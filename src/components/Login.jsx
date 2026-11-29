import React from 'react';
import { FcGoogle } from 'react-icons/fc';
import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../firebase';

export default function Login() {
  const handleGoogleLogin = async () => {
    try {
      // Switch back to popup mode
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Login failed:", error);
      // Provide user-friendly error messages
      if (error.code === 'auth/popup-blocked') {
        alert("The browser blocked the login popup. Please allow popups for this site and try again.");
      } else if (error.code === 'auth/cancelled-popup-request') {
        alert("The previous login request was cancelled. Please click 'Continue with Google' only once and wait for the popup.");
      } else {
        alert("Login failed: " + error.message);
      }
    }
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <div className="logo-icon-large"></div>
        <h1>SmartStudy AI</h1>
        <p>Study Smarter, Achieve Better </p>
        <ul className="features-list">
          <li> Get AI-powered help</li>
          <li> Generate quizzes</li>
          <li> Summarize notes</li>
          <li> Track your progress</li>
        </ul>
      </div>

      <div className="login-right">
        <div className="login-card">
          <h2>Welcome Back!</h2>
          <p className="subtitle">Continue your learning journey</p>
          
          <button onClick={handleGoogleLogin} className="google-btn">
            <FcGoogle size={24} /> Continue with Google
          </button>

          <p style={{ marginTop: '20px', fontSize: '12px', color: '#94a3b8' }}>
            Secure login powered by Firebase Authentication
          </p>
        </div>
      </div>
    </div>
  );
}