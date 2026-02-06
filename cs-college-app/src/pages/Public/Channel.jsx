import React from "react";
import VideoCard from "../../components/VideoCard";

export default function Channel() {
  const uploads = [
    { id: 1, title: "Learn C", videoURL: "/videos/sample.mp4", views: 200 },
    { id: 2, title: "AI Basics", videoURL: "/videos/sample2.mp4", views: 150 },
  ];

  return (
    <div className="channel-page animate-slide">
      <h2>📺 My Channel</h2>
      <div className="lessons-grid">
        {uploads.map((v) => (
          <VideoCard key={v.id} video={v} />
        ))}
      </div>
    </div>
  );
}
