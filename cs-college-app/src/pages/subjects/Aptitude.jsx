import React, { useState } from "react";
import "../Lessons.css";

export default function Aptitude() {
  const [openUnit, setOpenUnit] = useState(null);
  const toggleUnit = (id) => setOpenUnit(openUnit === id ? null : id);

  return (
    <div className="lessons-page animate-slide">

      <button className="btn ghost" onClick={() => window.history.back()}>
        ← Back to Subjects
      </button>

      <h2>📈 Quantitative Aptitude (Basic Level)</h2>
      <p>
        Aptitude builds mathematical thinking, accuracy, and problem-solving speed — 
        essential for placements and logical coding.
      </p>

      {/* ✅ Accordion Units */}
      <div className="accordion">

        {/* ✅ Unit 1 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(1)}>
            <h3>Unit 1: Number System</h3>
            <span>{openUnit === 1 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 1 && (
            <div className="accordion-content">
              
              <h4>Topics Covered</h4>
              <ul>
                <li>Types of numbers</li>
                <li>Divisibility rules</li>
                <li>Factors & multiples</li>
                <li>Prime numbers</li>
                <li>HCF & LCM</li>
              </ul>

              <h4>Important Formulas</h4>
              <p>LCM × HCF = Product of numbers (only for two numbers)</p>

              <h4>Example</h4>
              <p>Find LCM of 12 and 18 → 36</p>

            </div>
          )}
        </div>

        {/* ✅ Unit 2 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(2)}>
            <h3>Unit 2: Ratio & Proportion</h3>
            <span>{openUnit === 2 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 2 && (
            <div className="accordion-content">
              
              <h4>Topics Covered</h4>
              <ul>
                <li>Ratio basics</li>
                <li>Proportion (a:b :: c:d)</li>
                <li>Direct & inverse proportion</li>
                <li>Partnership problems</li>
              </ul>

              <h4>Formula</h4>
              <p>In direct proportion: x₁ / x₂ = y₁ / y₂</p>

              <h4>Example</h4>
              <p>If 3 workers complete a task in 6 days, 6 workers will complete in 3 days.</p>

            </div>
          )}
        </div>

        {/* ✅ Unit 3 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(3)}>
            <h3>Unit 3: Percentages & Profit–Loss</h3>
            <span>{openUnit === 3 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 3 && (
            <div className="accordion-content">
              
              <h4>Topics Covered</h4>
              <ul>
                <li>Basic % conversions</li>
                <li>Discount and markup</li>
                <li>Profit, loss & selling price</li>
                <li>Data interpretation basics</li>
              </ul>

              <h4>Formulas</h4>
              <ul>
                <li>Profit = SP − CP</li>
                <li>Loss = CP − SP</li>
                <li>% Profit = (Profit / CP) × 100</li>
              </ul>

              <h4>Example</h4>
              <p>A product bought for ₹200 and sold for ₹250 gives 25% profit.</p>

            </div>
          )}
        </div>

        {/* ✅ Unit 4 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(4)}>
            <h3>Unit 4: Time, Speed & Distance</h3>
            <span>{openUnit === 4 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 4 && (
            <div className="accordion-content">

              <h4>Topics Covered</h4>
              <ul>
                <li>Speed = Distance / Time</li>
                <li>Average speed</li>
                <li>Relative speed</li>
                <li>Train problems</li>
              </ul>

              <h4>Formula</h4>
              <p>Average Speed = Total Distance / Total Time</p>

              <h4>Example</h4>
              <p>If a car travels 60 km at 30 km/h → time = 2 hours.</p>

            </div>
          )}
        </div>

        {/* ✅ Unit 5 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(5)}>
            <h3>Unit 5: Simple & Compound Interest</h3>
            <span>{openUnit === 5 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 5 && (
            <div className="accordion-content">

              <h4>Topics Covered</h4>
              <ul>
                <li>Simple interest</li>
                <li>Compound interest</li>
                <li>Rate of growth</li>
                <li>Investment-based problems</li>
              </ul>

              <h4>Formulas</h4>
              <p>SI = (P × R × T) / 100</p>
              <p>CI = P (1 + R/100)ᵀ − P</p>

              <h4>Example</h4>
              <p>₹1000 at 10% for 2 years → SI = ₹200</p>

            </div>
          )}
        </div>

      </div>

      {/* ✅ Advanced Section */}
      <section className="advanced-section">
        <h2>💡 How Aptitude Helps in CS</h2>

        <div className="accordion">

          {/* ✅ Point 1 */}
          <div className="accordion-item">
            <div className="accordion-title" onClick={() => toggleUnit(101)}>
              <h3>1️⃣ Logic + Maths = Coding</h3>
              <span>{openUnit === 101 ? "▲" : "▼"}</span>
            </div>
            {openUnit === 101 && (
              <div className="accordion-content">
                <p>Aptitude strengthens logical flow, which directly improves coding skills.</p>
              </div>
            )}
          </div>

          {/* ✅ Point 2 */}
          <div className="accordion-item">
            <div className="accordion-title" onClick={() => toggleUnit(102)}>
              <h3>2️⃣ Competitive & Placement Test Booster</h3>
              <span>{openUnit === 102 ? "▲" : "▼"}</span>
            </div>
            {openUnit === 102 && (
              <div className="accordion-content">
                <p>Every company asks aptitude questions before technical rounds.</p>
              </div>
            )}
          </div>

        </div>
      </section>
    </div>
  );
}
