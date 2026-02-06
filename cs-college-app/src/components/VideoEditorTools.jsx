import React, { useState } from "react";

export default function VideoEditorTools({ videoRef }) {
  const [brightness, setBrightness] = useState(100);

  return (
    <div className="editor-tools">
      <h3>🎨 Adjustments</h3>
      <label>Brightness: {brightness}%</label>
      <input
        type="range"
        min="50"
        max="150"
        value={brightness}
        onChange={(e) => {
          setBrightness(e.target.value);
          videoRef.current.style.filter = `brightness(${e.target.value}%)`;
        }}
      />
    </div>
  );
}
