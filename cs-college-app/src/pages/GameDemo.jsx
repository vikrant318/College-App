import React from "react";


export default function GameDemo() {
  return (
    <div className="lessons-page animate-slide">
      

      <h2>🎮 Game Demo – Interactive Learning Mode</h2>
      <p>
        Welcome to the <strong>Game Demo</strong> section!  
        Here, students will soon experience learning through interactive mini-games built using
        <strong> Phaser.js</strong> — a 2D JavaScript game framework designed for fun educational experiences.
      </p>

      <section className="lesson-card" style={{ textAlign: "center" }}>
        <img
          src="https://cdn-icons-png.flaticon.com/512/992/992700.png"
          alt="Game Icon"
          style={{ width: "120px", marginBottom: "15px" }}
        />
        <h3>🚀 What’s Coming</h3>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li>🧩 Unit-based quiz challenges</li>
          <li>💡 Earn XP and badges for correct answers</li>
          <li>⚡ Level-up as you complete lessons</li>
          <li>🏆 Leaderboard and achievements system</li>
        </ul>
      </section>

      <div className="lessons-grid">
        <article className="lesson-card">
          <h3>🎯 Learning Through Play</h3>
          <p>
            Each subject will feature small games designed around real units —
            for example, drag-and-drop circuit symbols in <b>Electrical</b>,
            or geometry puzzles for <b>Engineering Graphics</b>.
          </p>
        </article>

        <article className="lesson-card">
          <h3>🧠 Built with Phaser.js</h3>
          <p>
            Phaser is a powerful 2D game framework that allows developers to
            create browser-based games using JavaScript and HTML5 Canvas.
            Our demo will include simple sprites, player interactions, and animations.
          </p>
        </article>

        <article className="lesson-card">
          <h3>⚙️ Planned Features</h3>
          <ul>
            <li>Interactive questions and real-time feedback</li>
            <li>Sound effects, timers, and visual rewards</li>
            <li>Support for multiple subjects and levels</li>
            <li>Score saving using LocalStorage</li>
          </ul>
        </article>
      </div>

      <section className="advanced-section">
        <h2>🛠️ Developer Notes</h2>
        <p>
          This section will integrate Phaser.js scripts inside React components.
          For now, it’s a static preview — once Phaser is added, you’ll be able
          to play the demo directly in this area below:
        </p>

        <div
          style={{
            border: "2px dashed #ccc",
            height: "300px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "12px",
            marginTop: "10px",
          }}
        >
          <h4 style={{ color: "#888" }}>🎮 Game Canvas Area (Coming Soon)</h4>
        </div>
      </section>

      <footer style={{ marginTop: "30px", textAlign: "center", color: "#666" }}>
        <p>Version 0.1 – Prototype under development by the CSE Department 🚧</p>
      </footer>
    </div>
  );
}
