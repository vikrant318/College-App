import React, { useState } from "react";
import "../lessons.css";

export default function Reasoning() {
  const [openUnit, setOpenUnit] = useState(null);
  const toggleUnit = (id) => setOpenUnit(openUnit === id ? null : id);

  return (
    <div className="lessons-page animate-slide">

      <button className="btn ghost" onClick={() => window.history.back()}>
        ← Back to Subjects
      </button>

      <h2>🧩 Reasoning (Basic Level)</h2>
      <p>
        Logical reasoning helps you think clearly, identify patterns, and solve
        problems — essential skills for engineers, programmers, and placement exams.
      </p>

      {/* ✅ Accordion Units */}
      <div className="accordion">

        {/* ✅ Unit 1 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(1)}>
            <h3>Unit 1: Introduction to Reasoning</h3>
            <span>{openUnit === 1 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 1 && (
            <div className="accordion-content">
              <h4>Topics Covered</h4>
              <ul>
                <li>What is reasoning?</li>
                <li>Types: Logical, Analytical, Verbal</li>
                <li>Importance for placements & aptitude exams</li>
                <li>How reasoning improves logical coding ability</li>
              </ul>

              <h4>Example</h4>
              <p>All programmers are logical. Rahul is a programmer → Rahul is logical.</p>
            </div>
          )}
        </div>

        {/* ✅ Unit 2 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(2)}>
            <h3>Unit 2: Coding & Decoding</h3>
            <span>{openUnit === 2 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 2 && (
            <div className="accordion-content">
              <h4>Topics Covered</h4>
              <ul>
                <li>Letter shifting (A+2 = C type)</li>
                <li>Word coding</li>
                <li>Pattern-based number coding</li>
                <li>Symbol substitutions</li>
                <li>Matrix coding (placement exams)</li>
              </ul>

              <h4>Example</h4>
              <p>If CAT = DBU, then DOG = ?</p>
              <p><strong>Answer:</strong> EPH</p>
            </div>
          )}
        </div>

        {/* ✅ Unit 3 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(3)}>
            <h3>Unit 3: Series & Patterns</h3>
            <span>{openUnit === 3 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 3 && (
            <div className="accordion-content">
              <h4>Topics Covered</h4>
              <ul>
                <li>Number Series (AP, GP, Squares, Cubes)</li>
                <li>Alphabet Series</li>
                <li>Alphanumeric Patterns</li>
                <li>Mixed Series + Logic Mapping</li>
              </ul>

              <h4>Example</h4>
              <p>2, 6, 12, 20, 30, ? → Next number is 42</p>
            </div>
          )}
        </div>

        {/* ✅ Unit 4 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(4)}>
            <h3>Unit 4: Blood Relations & Directions</h3>
            <span>{openUnit === 4 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 4 && (
            <div className="accordion-content">
              <h4>Topics Covered</h4>
              <ul>
                <li>Family tree problems</li>
                <li>Comparison-based relations</li>
                <li>Direction sense (N/E/W/S)</li>
                <li>Angle-based direction problems</li>
              </ul>

              <h4>Example</h4>
              <p>
                A is the brother of B. B is the mother of C.  
                → A is C’s uncle.
              </p>
            </div>
          )}
        </div>

        {/* ✅ Unit 5 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(5)}>
            <h3>Unit 5: Analytical Puzzles</h3>
            <span>{openUnit === 5 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 5 && (
            <div className="accordion-content">
              <h4>Topics Covered</h4>
              <ul>
                <li>Seating arrangements</li>
                <li>Comparison puzzles (taller/shorter type)</li>
                <li>Grouping/Selection puzzles</li>
                <li>Basic logical deduction</li>
              </ul>

              <h4>Example</h4>
              <p>
                5 people sit in a line. A is left of B, C is right of B...  
                → Solve arrangement step-by-step.
              </p>
            </div>
          )}
        </div>

      </div>

      {/* ✅ Extra CS/IT Section */}
      <section className="advanced-section">
        <h2>💡 Why Reasoning Matters in CS/IT</h2>

        <div className="accordion">

          {/* Point 1 */}
          <div className="accordion-item">
            <div className="accordion-title" onClick={() => toggleUnit(101)}>
              <h3>1️⃣ Debugging Mindset</h3>
              <span>{openUnit === 101 ? "▲" : "▼"}</span>
            </div>

            {openUnit === 101 && (
              <div className="accordion-content">
                <p>
                  Debugging requires the same step-by-step logic used in reasoning puzzles.
                </p>
              </div>
            )}
          </div>

          {/* Point 2 */}
          <div className="accordion-item">
            <div className="accordion-title" onClick={() => toggleUnit(102)}>
              <h3>2️⃣ Logical Thinking for Coding</h3>
              <span>{openUnit === 102 ? "▲" : "▼"}</span>
            </div>

            {openUnit === 102 && (
              <div className="accordion-content">
                <p>
                  Algorithms, if-else logic, and pattern-based coding become easier
                  when logical reasoning is strong.
                </p>
              </div>
            )}
          </div>

          {/* Point 3 */}
          <div className="accordion-item">
            <div className="accordion-title" onClick={() => toggleUnit(103)}>
              <h3>3️⃣ Placement Exam Preparation</h3>
              <span>{openUnit === 103 ? "▲" : "▼"}</span>
            </div>

            {openUnit === 103 && (
              <div className="accordion-content">
                <p>
                  Every company (TCS, Infosys, Wipro, Capgemini) asks reasoning  
                  questions in aptitude rounds.
                </p>
              </div>
            )}
          </div>

        </div>
      </section>

    </div>
  );
}
