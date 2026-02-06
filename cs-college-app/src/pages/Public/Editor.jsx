import React, { useRef, useState } from "react";
import VideoEditorTools from "../../components/VideoEditorTools";
import "./publicFeed.css";

export default function Editor() {
  const videoRef = useRef();
  const [videoURL, setVideoURL] = useState(null);

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (file) setVideoURL(URL.createObjectURL(file));
  };

  return (
    <div className="editor-page animate-slide">
      <h2>🎬 Video Editor</h2>
      <input type="file" accept="video/*" onChange={handleFile} />
      {videoURL && (
        <>
          <video ref={videoRef} src={videoURL} controls className="video-preview" />
          <VideoEditorTools videoRef={videoRef} />
        </>
      )}
    </div>
  );
}
