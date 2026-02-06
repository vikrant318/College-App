import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import LikeButton from "../../components/LikeButton";
import CommentBox from "../../components/CommentBox";
import "./publicFeed.css";

export default function VideoPlayer() {
  const { id } = useParams();
  const [video, setVideo] = useState(null);

  // Mock data — replace with Firestore fetch later
  useEffect(() => {
    setVideo({
      title: "Learn C in 60 Seconds",
      uploader: "Mayank",
      videoURL: "/videos/sample.mp4",
      views: 124,
      likes: 40,
      tags: ["C", "Programming", "Shorts"],
    });
  }, [id]);

  if (!video) return <p>Loading...</p>;

  return (
    <div className="video-player-page animate-slide">
      <video src={video.videoURL} controls className="video-player" />
      <h2>{video.title}</h2>
      <p>
        👤 {video.uploader} • 👁 {video.views} views
      </p>

      <LikeButton initialLikes={video.likes} />
      <CommentBox videoId={id} />

      <Link to="/public" className="btn ghost mt-4">
        ← Back to Feed
      </Link>
    </div>
  );
}
