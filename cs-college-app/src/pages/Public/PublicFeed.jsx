// src/pages/PublicFeed.jsx
import React from "react";
import { Link } from "react-router-dom";
import "./PublicFeed.css";

const PublicFeed = () => {
  const dummyPosts = [
    { id: 1, videoUrl: "/videos/demo1.mp4", title: "Learn C in 60 seconds" },
    { id: 2, videoUrl: "/videos/demo2.mp4", title: "Binary Tree concept easy" },
  ];

  return (
    <div className="public-feed">
      <h2>🎬 Public Mode — Learn & Share</h2>
      <Link to="/upload" className="upload-btn">+ Upload Short</Link>

      <div className="feed-grid">
        {dummyPosts.map((post) => (
          <div key={post.id} className="feed-item">
            <video src={post.videoUrl} controls loop muted />
            <p>{post.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PublicFeed;
