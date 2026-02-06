import React, { useState } from "react";

export default function CommentBox({ videoId }) {
  const [comments, setComments] = useState([]);
  const [input, setInput] = useState("");

  const addComment = () => {
    if (input.trim() === "") return;
    setComments([...comments, input]);
    setInput("");
  };

  return (
    <div className="comment-section mt-4">
      <h3>💬 Comments</h3>
      <input
        type="text"
        placeholder="Add a comment..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="input"
      />
      <button onClick={addComment} className="btn small mt-2">
        Post
      </button>
      <ul>
        {comments.map((c, i) => (
          <li key={i} className="comment">{c}</li>
        ))}
      </ul>
    </div>
  );
}
