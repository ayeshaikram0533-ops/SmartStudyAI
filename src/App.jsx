import React, { useState, useEffect } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import NotesSummarizer from './components/NotesSummarizer';
import Login from './components/Login';
import { FaBell, FaSearch } from 'react-icons/fa';
import { auth } from './firebase';
import { signOut } from 'firebase/auth';

export default function App() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');

  // Check if user is already logged in on page refresh
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUser(null);
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  // If no user is logged in, show the Login page
  if (!user) {
    return <Login onLogin={setUser} />;
  }

  // If user is logged in, show the Dashboard
  return (
    <div className="app-container">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="main-content">
        <header className="top-navbar">
          <div className="search-bar">
            <FaSearch />
            <input type="text" placeholder="Search here..." />
          </div>
          <div className="user-actions">
            <FaBell className="icon" />
            <button onClick={handleLogout} className="logout-btn">Logout</button>
            <img src={user.photoURL} alt="Avatar" className="avatar-img" />
          </div>
        </header>

        <div className="page-content">
          {activeTab === 'dashboard' && (
            <div>
              <h1>Hello {user.displayName || 'Student'}! </h1>
              <p>Keep going! You're doing great today.</p>
              <div className="dashboard-grid">
                <div className="stat-card"><h3>12</h3><p>Total Quizzes</p></div>
                <div className="stat-card"><h3>8</h3><p>Notes Saved</p></div>
                <div className="stat-card"><h3>75%</h3><p>Study Progress</p></div>
              </div>
            </div>
          )}

          {activeTab === 'notes' && (
            <div>
              <h1>Notes Summarizer</h1>
              <p>Turn long notes into short, key points!</p>
              <NotesSummarizer />
            </div>
          )}

          {['assistant', 'quiz', 'planner', 'history'].includes(activeTab) && (
            <div>
              <h1 style={{textTransform: 'capitalize'}}>{activeTab} Page</h1>
              <p>This feature is coming soon to SmartStudy AI.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}