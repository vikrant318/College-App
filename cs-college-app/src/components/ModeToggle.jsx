
import React, { useState } from "react";
import { useMode } from "../context/ModeContext";
import { useNavigate } from "react-router-dom";
import "./ModeToggle.css";


const ModeToggle = () => {
  const { mode, toggleMode } = useMode();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  // Mode change handler
  const handleSelect = (newMode) => {
    toggleMode(newMode);
    setOpen(false);
    // Navigate to default page for each mode
    if (newMode === 'college') navigate('/');
    else if (newMode === 'personal') navigate('/friends');
    else if (newMode === 'public') navigate('/public');
  };

  const getIcon = (modeName) => {
    if (modeName === "college") return "🎓";
    if (modeName === "personal") return "👤";
    if (modeName === "public") return "🌍";
  };

  // List of all modes except current one
  const otherModes = ["college", "personal", "public"].filter(
    (m) => m !== mode
  );

  return (
    <div className="mode-toggle-container">
      {/* Main button */}
      <button className="mode-btn" onClick={() => setOpen(!open)}>
        {getIcon(mode)} {mode.charAt(0).toUpperCase() + mode.slice(1)} ▾
      </button>

      {/* Dropdown options */}
      {open && (
        <div className="mode-dropdown">
          {otherModes.map((m) => (
            <button key={m} onClick={() => handleSelect(m)}>
              {getIcon(m)} {m.charAt(0).toUpperCase() + m.slice(1)} Mode
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ModeToggle;
