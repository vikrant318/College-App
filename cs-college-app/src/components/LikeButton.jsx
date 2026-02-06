import React, { useState } from "react";

export default function LikeButton({ initialLikes }) {
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);

  const toggleLike = () => {
    setLiked(!liked);
    setLikes(likes + (liked ? -1 : 1));
  };

  return (
    <button onClick={toggleLike} className="btn small">
      {liked ? "💖 Liked" : "🤍 Like"} ({likes})
    </button>
  );
}
