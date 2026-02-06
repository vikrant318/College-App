import React, { useState } from "react";
import { useAuth } from "../firebase/AuthContext";
import { useMode } from "../context/ModeContext";
import "./Profile.css";

export default function Profile() {
  const { user } = useAuth();
  const { mode } = useMode();
  const [activeTab, setActiveTab] = useState("info");

  // ================= COLLEGE PROFILE =================
  const CollegeProfile = () => (
    <div className="profile-content">
      <div className="profile-header">
        <div className="profile-avatar">
          {user?.photoURL ? (
            <img src={user.photoURL} alt="Profile" />
          ) : (
            <div className="avatar-placeholder">
              {user?.displayName?.charAt(0) || user?.email?.charAt(0) || "?"}
            </div>
          )}
        </div>
        <div className="profile-info">
          <h3>{user?.displayName || "Student Name"}</h3>
          <p className="student-id">ID: CSE2023001</p>
          <p className="student-year">3rd Year • Computer Science</p>
        </div>
      </div>

      <div className="profile-tabs">
        <button
          className={`tab ${activeTab === "info" ? "active" : ""}`}
          onClick={() => setActiveTab("info")}
        >
          Academic Info
        </button>
        <button
          className={`tab ${activeTab === "progress" ? "active" : ""}`}
          onClick={() => setActiveTab("progress")}
        >
          Progress
        </button>
        <button
          className={`tab ${activeTab === "achievements" ? "active" : ""}`}
          onClick={() => setActiveTab("achievements")}
        >
          Achievements
        </button>
      </div>

      <div className="tab-content">
        {activeTab === "info" && (
          <div className="academic-info">
            <div className="info-grid">
              <div className="info-card">
                <h4>Current Semester</h4>
                <p>Semester 5</p>
                <span className="info-label">Fall 2025</span>
              </div>
              <div className="info-card">
                <h4>CGPA</h4>
                <p>8.75</p>
                <span className="info-label">Out of 10</span>
              </div>
              <div className="info-card">
                <h4>Attendance</h4>
                <p>85%</p>
                <span className="info-label">This Semester</span>
              </div>
              <div className="info-card">
                <h4>Credits</h4>
                <p>75/120</p>
                <span className="info-label">Completed</span>
              </div>
            </div>

            <div className="contact-info">
              <h4>Contact Information</h4>
              <p><strong>Email:</strong> {user?.email}</p>
              <p><strong>Student Email:</strong> student@college.edu</p>
              <p><strong>Phone:</strong> +1 234 567 8900</p>
            </div>
          </div>
        )}

        {activeTab === "progress" && (
          <div className="progress-section">
            <div className="semester-progress">
              <h4>Current Semester Progress</h4>
              <div className="course-list">
                {["Data Structures", "Algorithm Design", "Web Development", "Database Systems"].map(course => (
                  <div key={course} className="course-item">
                    <div className="course-header">
                      <span>{course}</span>
                      <span className="grade">A-</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress" style={{ width: "75%" }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "achievements" && (
          <div className="achievements-section">
            <div className="achievements-grid">
              <div className="achievement-card unlocked">
                <span className="achievement-icon">🏆</span>
                <h4>Perfect Attendance</h4>
                <p>Maintained 100% attendance for a month</p>
              </div>
              <div className="achievement-card unlocked">
                <span className="achievement-icon">⭐</span>
                <h4>Dean's List</h4>
                <p>Achieved CGPA above 9.0</p>
              </div>
              <div className="achievement-card">
                <span className="achievement-icon">🎯</span>
                <h4>Project Master</h4>
                <p>Complete 5 major projects</p>
              </div>
              <div className="achievement-card">
                <span className="achievement-icon">🌟</span>
                <h4>Code Warrior</h4>
                <p>Win a coding competition</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  // ================= PERSONAL PROFILE =================
  const PersonalProfile = () => (
    <div className="profile-content">
      <div className="profile-header">
        <div className="profile-avatar">
          {user?.photoURL ? (
            <img src={user.photoURL} alt="Profile" />
          ) : (
            <div className="avatar-placeholder">
              {user?.displayName?.charAt(0) || user?.email?.charAt(0) || "?"}
            </div>
          )}
        </div>
        <div className="profile-info">
          <h3>{user?.displayName || "User Name"}</h3>
          <p className="status">📚 Learning React</p>
          <button className="edit-profile-btn">Edit Profile</button>
        </div>
      </div>

      <div className="profile-tabs">
        <button
          className={`tab ${activeTab === "info" ? "active" : ""}`}
          onClick={() => setActiveTab("info")}
        >
          About
        </button>
        <button
          className={`tab ${activeTab === "progress" ? "active" : ""}`}
          onClick={() => setActiveTab("progress")}
        >
          Activity
        </button>
        <button
          className={`tab ${activeTab === "achievements" ? "active" : ""}`}
          onClick={() => setActiveTab("achievements")}
        >
          Interests
        </button>
      </div>

      <div className="tab-content">
        {activeTab === "info" && (
          <div className="personal-info">
            <div className="bio-section">
              <h4>Bio</h4>
              <p>
                Computer Science student passionate about web development and
                AI. Always eager to learn and collaborate on exciting projects!
              </p>
            </div>

            <div className="contact-info">
              <h4>Contact Information</h4>
              <p><strong>Email:</strong> {user?.email}</p>
              <p><strong>GitHub:</strong> @username</p>
              <p><strong>LinkedIn:</strong> /in/username</p>
            </div>

            <div className="skills-section">
              <h4>Skills</h4>
              <div className="skills-grid">
                {["React", "JavaScript", "Python", "Node.js", "Git", "Firebase"].map(skill => (
                  <span key={skill} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "progress" && (
          <div className="activity-section">
            <div className="activity-timeline">
              <div className="timeline-item">
                <span className="time">2 hours ago</span>
                <div className="activity-content">
                  <span className="activity-icon">📝</span>
                  <div className="activity-text">
                    <strong>Completed Assignment</strong>
                    <p>Submitted Web Development Project</p>
                  </div>
                </div>
              </div>
              <div className="timeline-item">
                <span className="time">Yesterday</span>
                <div className="activity-content">
                  <span className="activity-icon">🏆</span>
                  <div className="activity-text">
                    <strong>Achievement Unlocked</strong>
                    <p>Completed 30 Days Coding Challenge</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "achievements" && (
          <div className="interests-section">
            <div className="interests-grid">
              <div className="interest-card">
                <span className="interest-icon">💻</span>
                <h4>Programming</h4>
                <p>Web Development, Mobile Apps</p>
              </div>
              <div className="interest-card">
                <span className="interest-icon">🤖</span>
                <h4>AI & ML</h4>
                <p>Deep Learning, Neural Networks</p>
              </div>
              <div className="interest-card">
                <span className="interest-icon">🎮</span>
                <h4>Game Dev</h4>
                <p>Unity, Game Design</p>
              </div>
              <div className="interest-card">
                <span className="interest-icon">📱</span>
                <h4>UI/UX</h4>
                <p>User Interface Design</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  // ================= PUBLIC PROFILE =================
  const PublicProfile = () => (
    <div className="profile-content public-profile">
      <div className="profile-header">
        <div className="profile-avatar">
          {user?.photoURL ? (
            <img src={user.photoURL} alt="Profile" />
          ) : (
            <div className="avatar-placeholder">
              {user?.displayName?.charAt(0) || "?"}
            </div>
          )}
        </div>
        <div className="profile-info">
          <h3>{user?.displayName || "Guest User"}</h3>
          <p>Public Portfolio</p>
        </div>
      </div>

      <div className="public-section">
        <h4>Featured Projects</h4>
        <div className="projects-grid">
          <div className="project-card">
            <h4>Portfolio Website</h4>
            <p>React + Firebase</p>
          </div>
          <div className="project-card">
            <h4>AI Chatbot</h4>
            <p>Python + TensorFlow</p>
          </div>
        </div>
      </div>
    </div>
  );

  // ================= FINAL RETURN =================
  return (
    <div className="profile-container">
      {mode === "college" && <CollegeProfile />}
      {mode === "personal" && <PersonalProfile />}
      {mode === "public" && <PublicProfile />}
    </div>
  );
}
