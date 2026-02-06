// src/pages/AuthPage.jsx
import React from "react";
import { useAuth } from "../firebase/AuthContext";
import EmailSignIn from "../components/EmailSignIn";
import "./AuthPage.css"; // styling for professional UI

export default function AuthPage() {
  const { user, signOut } = useAuth();

  return (
    <div className="auth-wrapper">
      {/* Background header section */}
      <div className="auth-header">
        <h1>Welcome to <span className="brand">EduConnect</span></h1>
        <p>Your secure portal for students, teachers, and learners.</p>
      </div>

      {/* Main Authentication Card */}
      <div className="auth-card">
        <div className="auth-left">
          <EmailSignIn />
        </div>

        <div className="auth-right">
          <h2>📱 Other Login Options</h2>
          <p>
            In future updates, you’ll be able to log in using:
          </p>
          <ul>
            <li>Google or GitHub accounts</li>
            <li>Phone / OTP verification</li>
            <li>College Single Sign-On (SSO)</li>
          </ul>
          <p className="tip">
            ⚙️ You can enable these from Firebase Console → Authentication → Sign-in Methods.
          </p>
        </div>
      </div>

      {/* Divider */}
      <hr className="auth-divider" />

      {/* Show user info */}
      {user ? (
        <div className="auth-user-info">
          <h3>✅ Signed in as</h3>
          <p><strong>{user.email || user.phoneNumber}</strong></p>
          <button onClick={signOut} className="signout-btn">Sign Out</button>
        </div>
      ) : (
        <p className="not-signed">You are not signed in yet.</p>
      )}
    </div>
  );
}
