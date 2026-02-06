import React, { useState } from "react";
import "../lessons.css";

export default function EnglishComm() {
  const [openUnit, setOpenUnit] = useState(null);
  const toggleUnit = (id) => setOpenUnit(openUnit === id ? null : id);

  return (
    <div className="lessons-page animate-slide">

      <button className="btn ghost" onClick={() => window.history.back()}>
        ← Back to Subjects
      </button>

      <h2>🗣️ Communication Skills (BT-103)</h2>
      <p>
        This course builds strong communication, writing, and professional skills 
        important for engineers, programmers, and technical professionals.
      </p>

      {/* ✅ Accordion Units */}
      <div className="accordion">

        {/* ✅ Unit 1 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(1)}>
            <h3>Unit 1: Common Errors in Writing</h3>
            <span>{openUnit === 1 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 1 && (
            <div className="accordion-content">

              <h4>Topics Covered</h4>
              <ul>
                <li>Articles (a, an, the)</li>
                <li>Subject–Verb Agreement</li>
                <li>Prepositions</li>
                <li>Active & Passive Voice</li>
                <li>Direct & Indirect Speech</li>
                <li>Sentence Structure & Correction</li>
              </ul>

              <h4>Examples</h4>
              <p><strong>Incorrect:</strong> He go to college everyday.</p>
              <p><strong>Correct:</strong> He goes to college every day.</p>

              <h4>Why Important</h4>
              <p>Removes common grammar mistakes and improves your writing quality.</p>

            </div>
          )}
        </div>

        {/* ✅ Unit 2 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(2)}>
            <h3>Unit 2: Vocabulary & Comprehension</h3>
            <span>{openUnit === 2 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 2 && (
            <div className="accordion-content">

              <h4>Topics Covered</h4>
              <ul>
                <li>Prefixes & Suffixes</li>
                <li>Synonyms & Antonyms</li>
                <li>Foreign word roots (Latin/Greek)</li>
                <li>Reading Comprehension</li>
              </ul>

              <h4>Tips to Improve</h4>
              <ul>
                <li>Read 10 minutes of English every day</li>
                <li>Maintain a vocabulary notebook</li>
              </ul>

            </div>
          )}
        </div>

        {/* ✅ Unit 3 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(3)}>
            <h3>Unit 3: Communication Basics</h3>
            <span>{openUnit === 3 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 3 && (
            <div className="accordion-content">

              <h4>Topics Covered</h4>
              <ul>
                <li>Meaning, process & importance of communication</li>
                <li>7 C’s of effective communication</li>
                <li>Barriers to communication</li>
                <li>Verbal & Non-verbal communication</li>
              </ul>

              <h4>Real Life Example</h4>
              <p>
                In technical interviews, clear communication helps you explain 
                logic and thought process effectively.
              </p>

            </div>
          )}
        </div>

        {/* ✅ Unit 4 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(4)}>
            <h3>Unit 4: Writing Skills</h3>
            <span>{openUnit === 4 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 4 && (
            <div className="accordion-content">

              <h4>Topics Covered</h4>
              <ul>
                <li>Planning, drafting & editing</li>
                <li>Précis writing</li>
                <li>Technical definitions</li>
                <li>Technical descriptions</li>
                <li>Types of reports: trouble, lab, progress</li>
              </ul>

              <h4>Example</h4>
              <p><strong>Technical Definition:</strong> “A router is a networking device that forwards data packets between computer networks.”</p>

            </div>
          )}
        </div>

        {/* ✅ Unit 5 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(5)}>
            <h3>Unit 5: Business Correspondence</h3>
            <span>{openUnit === 5 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 5 && (
            <div className="accordion-content">

              <h4>Topics Covered</h4>
              <ul>
                <li>Formal letter structure</li>
                <li>Resume writing guidelines</li>
                <li>Email etiquette</li>
                <li>Quotation, Order & Complaint letters</li>
                <li>Tender writing basics</li>
              </ul>

              <h4>Email Example</h4>
              <p><strong>Subject:</strong> Request for Internship Certificate</p>
              <p>Dear Sir/Madam, I request you to kindly provide…</p>

            </div>
          )}
        </div>
      </div>

      {/* ✅ Advanced Section for CS Students */}
      <section className="advanced-section">
        <h2>💡 Advanced Communication Skills for CS/IT Students</h2>

        <div className="accordion">

          {/* ✅ Topic A */}
          <div className="accordion-item">
            <div className="accordion-title" onClick={() => toggleUnit(101)}>
              <h3>1️⃣ Technical Documentation</h3>
              <span>{openUnit === 101 ? "▲" : "▼"}</span>
            </div>

            {openUnit === 101 && (
              <div className="accordion-content">
                <p>Clear documentation ensures your code is understood by teams worldwide.</p>
                <ul>
                  <li>API documentation</li>
                  <li>README writing</li>
                  <li>Project architecture notes</li>
                </ul>
              </div>
            )}
          </div>

          {/* ✅ Topic B */}
          <div className="accordion-item">
            <div className="accordion-title" onClick={() => toggleUnit(102)}>
              <h3>2️⃣ Communication in Team Projects</h3>
              <span>{openUnit === 102 ? "▲" : "▼"}</span>
            </div>

            {openUnit === 102 && (
              <div className="accordion-content">
                <p>Essential for GitHub collaboration, agile meetings, and sharing updates.</p>
              </div>
            )}
          </div>

          {/* ✅ Topic C */}
          <div className="accordion-item">
            <div className="accordion-title" onClick={() => toggleUnit(103)}>
              <h3>3️⃣ Interview Communication Skills</h3>
              <span>{openUnit === 103 ? "▲" : "▼"}</span>
            </div>

            {openUnit === 103 && (
              <div className="accordion-content">
                <p>
                  Helps explain algorithms, debugging steps, and project concepts with confidence.
                </p>
              </div>
            )}
          </div>

        </div>
      </section>
    </div>
  );
}
