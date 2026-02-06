import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./UploadPost.css";

const UploadPost = () => {
  const [video, setVideo] = useState(null);
  const [title, setTitle] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("video/")) {
      setVideo(file);
      setPreviewUrl(URL.createObjectURL(file));
    } else {
      alert("Please upload a valid video file 🎥");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!video || !title) {
      alert("Please add a video and title!");
      return;
    }

    // ⚙️ Firebase Upload Logic (to be added later)
    console.log("Uploading:", title, video);
    alert("✅ Video uploaded successfully!");
    navigate("/public");
  };

  return (
    <div className="upload-page">
      <h2>📤 Upload Your Short</h2>

      <form className="upload-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter short title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input type="file" accept="video/*" onChange={handleFileChange} />

        {previewUrl && (
          <video
            src={previewUrl}
            controls
            className="preview-video"
            loop
            muted
          />
        )}

        <button type="submit" className="upload-btn">
          Upload Short 🚀
        </button>
      </form>
    </div>
  );
};

export default UploadPost;
