import React from 'react';
import { FaHome, FaRobot, FaLightbulb, FaFileAlt, FaCalendarAlt, FaHistory, FaCog, FaSignOutAlt } from 'react-icons/fa';

export default function Sidebar({ activeTab, setActiveTab }) {
  const menuItems = [
    { id: 'dashboard', icon: <FaHome />, label: 'Dashboard' },
    { id: 'assistant', icon: <FaRobot />, label: 'AI Assistant' },
    { id: 'quiz', icon: <FaLightbulb />, label: 'Quiz Generator' },
    { id: 'notes', icon: <FaFileAlt />, label: 'Notes Summarizer' },
    { id: 'planner', icon: <FaCalendarAlt />, label: 'Study Planner' },
    { id: 'history', icon: <FaHistory />, label: 'Study History' },
  ];

  return (
    <aside className="sidebar">
      <div className="logo-area">
        <div className="logo-icon">🎓</div>
        <h2>SmartStudy AI</h2>
      </div>
      <nav className="nav-menu">
        {menuItems.map((item) => (
          <button key={item.id} onClick={() => setActiveTab(item.id)} className={activeTab === item.id ? 'active' : ''}>
            {item.icon} {item.label}
          </button>
        ))}
      </nav>
      <div className="bottom-menu">
        <button><FaCog /> Settings</button>
        <button><FaSignOutAlt /> Logout</button>
      </div>
    </aside>
  );
}