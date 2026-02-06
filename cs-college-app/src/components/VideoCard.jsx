import React from "react";
import { Link } from "react-router-dom";

export default function VideoCard({ video }) {
  return (
    <div className="video-card">
      <Link to={`/video/${video.id}`}>
        <video src={video.videoURL} muted />
      </Link>
      <h4>{video.title}</h4>
      <p>👁 {video.views} views</p>
    </div>
  );
}
