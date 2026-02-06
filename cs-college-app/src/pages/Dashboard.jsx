import React from 'react';
import { useMode } from '../context/ModeContext';
import './Dashboard.css';

export default function Dashboard() {
  const { mode } = useMode();
  
  const CollegeDashboard = () => (
    <div className="dashboard-grid">
      <section className="dashboard-section attendance-section">
        <h3>Attendance Overview</h3>
        <div className="attendance-stats">
          <div className="stat-card">
            <span className="stat-value">85%</span>
            <span className="stat-label">Overall</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">12</span>
            <span className="stat-label">Days Left</span>
          </div>
        </div>
      </section>

      <section className="dashboard-section upcoming-section">
        <h3>Upcoming</h3>
        <div className="upcoming-list">
          <div className="upcoming-item">
            <span className="time">10:30 AM</span>
            <span className="event">Data Structures Lab</span>
          </div>
          <div className="upcoming-item">
            <span className="time">2:00 PM</span>
            <span className="event">Algorithm Design Quiz</span>
          </div>
        </div>
      </section>

      <section className="dashboard-section progress-section">
        <h3>Learning Progress</h3>
        <div className="progress-bars">
          <div className="progress-item">
            <label>Web Development</label>
            <div className="progress-bar">
              <div className="progress" style={{ width: '75%' }}></div>
            </div>
          </div>
          <div className="progress-item">
            <label>Python Programming</label>
            <div className="progress-bar">
              <div className="progress" style={{ width: '60%' }}></div>
            </div>
          </div>
        </div>
      </section>

      <section className="dashboard-section achievements-section">
        <h3>Recent Achievements</h3>
        <div className="achievements-grid">
          <div className="achievement-card">
            <span className="achievement-icon">🏆</span>
            <span className="achievement-name">Code Master</span>
          </div>
          <div className="achievement-card">
            <span className="achievement-icon">⭐</span>
            <span className="achievement-name">Perfect Attendance</span>
          </div>
        </div>
      </section>
    </div>
  );

  const PersonalDashboard = () => (
    <div className="dashboard-grid">
      <section className="dashboard-section friends-section">
        <h3>Friends Online</h3>
        <div className="friends-list">
          <div className="friend-item online">
            <span className="friend-avatar">👤</span>
            <span className="friend-name">Alex</span>
            <span className="status">Coding</span>
          </div>
          <div className="friend-item online">
            <span className="friend-avatar">👤</span>
            <span className="friend-name">Sarah</span>
            <span className="status">In Class</span>
          </div>
        </div>
      </section>

      <section className="dashboard-section activity-section">
        <h3>Recent Activity</h3>
        <div className="activity-list">
          <div className="activity-item">
            <span className="activity-icon">📝</span>
            <span className="activity-text">Shared notes from Database class</span>
            <span className="activity-time">2h ago</span>
          </div>
          <div className="activity-item">
            <span className="activity-icon">🎮</span>
            <span className="activity-text">Completed coding challenge</span>
            <span className="activity-time">5h ago</span>
          </div>
        </div>
      </section>

      <section className="dashboard-section quick-actions">
        <h3>Quick Actions</h3>
        <div className="actions-grid">
          <button className="action-btn">
            <span className="action-icon">📹</span>
            Start Call
          </button>
          <button className="action-btn">
            <span className="action-icon">💬</span>
            New Chat
          </button>
          <button className="action-btn">
            <span className="action-icon">📁</span>
            Share Files
          </button>
          <button className="action-btn">
            <span className="action-icon">📝</span>
            Create Note
          </button>
        </div>
      </section>

      <section className="dashboard-section mood-section">
        <h3>Daily Mood</h3>
        <div className="mood-tracker">
          <div className="mood-item selected">
            <span className="mood-emoji">😊</span>
            <span className="mood-label">Productive</span>
          </div>
          <div className="mood-item">
            <span className="mood-emoji">🤔</span>
            <span className="mood-label">Learning</span>
          </div>
          <div className="mood-item">
            <span className="mood-emoji">💪</span>
            <span className="mood-label">Focused</span>
          </div>
        </div>
      </section>
    </div>
  );

  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">
        {mode === 'college' ? 'College Dashboard' : 'Personal Space'}
      </h2>
      {mode === 'college' ? <CollegeDashboard /> : <PersonalDashboard />}
    </div>
  );
}
