import React, { useState } from "react";
import "./Chemistry.css";

export default function Chemistry() {
  const [openUnit, setOpenUnit] = useState(null);

  const toggleUnit = (id) => {
    setOpenUnit(openUnit === id ? null : id);
  };

  return (
    <div className="lessons-page animate-slide">
      <button className="btn ghost" onClick={() => window.history.back()}>
        ← Back to Subjects
      </button>

      <h2>🧪 BT-101 Engineering Chemistry</h2>
      <p>
        Select any unit to open full detailed notes with examples & explanations.
      </p>

      {/* ✅ UNIT LIST */}
      <div className="accordion">

        {/* ✅ UNIT 1 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(1)}>
            <h3>Unit 1: Water – Analysis, Treatments & Industrial Applications</h3>
            <span>{openUnit === 1 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 1 && (
            <div className="accordion-content">
              <h4>Sources of Water</h4>
              <ul>
                <li>Surface water</li>
                <li>Ground water</li>
                <li>Sea water</li>
                <li>Rain water</li>
              </ul>

              <h4>Impurities</h4>
              <p>Physical, chemical, biological, dissolved gases.</p>

              <h4>Hardness of Water</h4>
              <p>
                Hardness is due to presence of Ca²⁺ and Mg²⁺ ions.
                Types: Temporary & Permanent.
              </p>

              <h4>EDTA Method</h4>
              <pre>
Hardness (ppm) = (EDTA × Factor × 1000) / Sample Volume
              </pre>

              <h4>Alkalinity</h4>
              <p>
                Measured using indicators like phenolphthalein & methyl orange.
              </p>

              <h4>Industrial Applications</h4>
              <ul>
                <li>Boilers</li>
                <li>Food industries</li>
                <li>Power plants</li>
                <li>Chemical industries</li>
              </ul>
            </div>
          )}
        </div>

        {/* ✅ UNIT 2 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(2)}>
            <h3>Unit 2: Boiler Problems & Softening Methods</h3>
            <span>{openUnit === 2 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 2 && (
            <div className="accordion-content">
              <h4>Boiler Problems</h4>
              <ul>
                <li>Sludge & Scale formation</li>
                <li>Priming & Foaming</li>
                <li>Boiler corrosion</li>
                <li>Caustic embrittlement</li>
              </ul>

              <h4>Softening Methods</h4>
              <ul>
                <li>Lime–Soda Method</li>
                <li>Zeolite Process</li>
                <li>Ion Exchange Method</li>
              </ul>

              <h4>Numerical Topics</h4>
              <p>Hardness removal calculations for each method.</p>
            </div>
          )}
        </div>

        {/* ✅ UNIT 3 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(3)}>
            <h3>Unit 3: Lubricants and Lubrication</h3>
            <span>{openUnit === 3 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 3 && (
            <div className="accordion-content">
              <h4>Mechanism of Lubrication</h4>
              <p>Fluid lubrication, boundary lubrication, extreme pressure lubrication.</p>

              <h4>Important Properties</h4>
              <ul>
                <li>Viscosity & Viscosity Index</li>
                <li>Flash & Fire point</li>
                <li>Cloud & Pour point</li>
                <li>Aniline point</li>
                <li>Saponification value</li>
              </ul>
            </div>
          )}
        </div>

        {/* ✅ UNIT 4 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(4)}>
            <h3>Unit 4: Polymer & Polymerization</h3>
            <span>{openUnit === 4 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 4 && (
            <div className="accordion-content">
              <h4>Types of Polymerization</h4>
              <ul>
                <li>Free radical polymerization</li>
                <li>Ionic polymerization</li>
              </ul>

              <h4>Thermoplastic vs Thermosetting Polymers</h4>
              <p>Difference & examples.</p>

              <h4>Important Polymers</h4>
              <ul>
                <li>PVC</li>
                <li>PMMA</li>
                <li>Teflon</li>
                <li>Nylon 6 & 6:6</li>
                <li>Buna N & Buna S</li>
              </ul>
            </div>
          )}
        </div>

        {/* ✅ UNIT 5 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(5)}>
            <h3>Unit 5: Phase Equilibrium & Corrosion</h3>
            <span>{openUnit === 5 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 5 && (
            <div className="accordion-content">
              <h4>Phase Rule</h4>
              <p>Gibbs Phase Rule and applications.</p>

              <h4>Phase Diagrams</h4>
              <ul>
                <li>Water system</li>
                <li>Binary eutectic (Cu–Ag)</li>
              </ul>

              <h4>Corrosion Types</h4>
              <ul>
                <li>Galvanic</li>
                <li>Pitting</li>
                <li>Stress corrosion</li>
              </ul>

              <h4>Prevention Methods</h4>
              <ul>
                <li>Coatings</li>
                <li>Galvanization</li>
                <li>Cathodic protection</li>
              </ul>
            </div>
          )}
        </div>

        {/* ✅ UNIT 6 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(6)}>
            <h3>Unit 6: Spectroscopic Techniques</h3>
            <span>{openUnit === 6 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 6 && (
            <div className="accordion-content">
              <h4>Types of Spectroscopy</h4>
              <ul>
                <li>Electronic Spectroscopy</li>
                <li>Vibrational Spectroscopy</li>
                <li>Rotational Spectroscopy</li>
              </ul>

              <h4>Applications</h4>
              <p>Material identification, molecular structure analysis.</p>
            </div>
          )}
        </div>

        {/* ✅ UNIT 7 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(7)}>
            <h3>Unit 7: Periodic Properties</h3>
            <span>{openUnit === 7 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 7 && (
            <div className="accordion-content">
              <h4>Properties</h4>
              <ul>
                <li>Effective nuclear charge</li>
                <li>Atomic & ionic size</li>
                <li>Electron affinity</li>
                <li>Electronegativity</li>
                <li>Oxidation states</li>
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* ✅ ADVANCED SECTION */}
      {/* ✅ ADVANCED SECTION */}
<section className="advanced-section">
  <h2>💡 Advanced Topics for CS Students</h2>
  <p>
    Chemistry + Computer Science = Future Technology.  
    Explore how chemical science is deeply connected with AI, Machine Learning,
    IoT, Robotics, AR/VR, Semiconductor Design and Material Science.
  </p>

  <div className="accordion">

    {/* ✅ ADV 1 */}
    <div className="accordion-item">
      <div className="accordion-title" onClick={() => toggleUnit(100)}>
        <h3>1️⃣ IoT in Chemical Monitoring</h3>
        <span>{openUnit === 100 ? "▲" : "▼"}</span>
      </div>

      {openUnit === 100 && (
        <div className="accordion-content">
          <h4>What is IoT-based Chemical Monitoring?</h4>
          <p>
            IoT sensors measure real-time chemical parameters like pH, temperature,
            turbidity, gas concentration, and hardness of water.
          </p>

          <h4>Examples</h4>
          <ul>
            <li>Smart water quality monitoring systems</li>
            <li>Pollution tracking sensors</li>
            <li>Industrial chemical reactor monitoring</li>
          </ul>

          <h4>How CS is used?</h4>
          <ul>
            <li>Sensor data collection</li>
            <li>Cloud storage (Firebase, AWS, Azure)</li>
            <li>Machine learning predictions</li>
          </ul>

          <h4>Mini Project Idea</h4>
          <p>IoT + ESP32 + pH sensor + React dashboard.</p>
        </div>
      )}
    </div>

    {/* ✅ ADV 2 */}
    <div className="accordion-item">
      <div className="accordion-title" onClick={() => toggleUnit(101)}>
        <h3>2️⃣ Mixed Reality for Molecular Visualization (MR / AR / VR)</h3>
        <span>{openUnit === 101 ? "▲" : "▼"}</span>
      </div>

      {openUnit === 101 && (
        <div className="accordion-content">
          <h4>Where MR is used?</h4>
          <p>
            MR allows students to view 3D molecules, atom structures, bond angles,
            electron clouds, and reaction animations.
          </p>

          <h4>Technologies Involved</h4>
          <ul>
            <li>Unity 3D</li>
            <li>Three.js + WebXR</li>
            <li>Microsoft HoloLens</li>
          </ul>

          <h4>CS Impact</h4>
          <ul>
            <li>Model rendering algorithms</li>
            <li>3D animations & shaders</li>
            <li>Spatial computing</li>
          </ul>

          <h4>Mini Project Idea</h4>
          <p>
            “3D DNA Helix Viewer” built using **Three.js**.
          </p>
        </div>
      )}
    </div>

    {/* ✅ ADV 3 */}
    <div className="accordion-item">
      <div className="accordion-title" onClick={() => toggleUnit(102)}>
        <h3>3️⃣ AI & Computational Chemistry</h3>
        <span>{openUnit === 102 ? "▲" : "▼"}</span>
      </div>

      {openUnit === 102 && (
        <div className="accordion-content">
          <h4>What is Computational Chemistry?</h4>
          <p>
            AI and supercomputers simulate chemical reactions, predict molecular
            structures, and create new materials.
          </p>

          <h4>Where CS is used?</h4>
          <ul>
            <li>Machine learning molecular predictions</li>
            <li>Simulation using Python + TensorFlow</li>
            <li>Quantum computing algorithms</li>
          </ul>

          <h4>Examples</h4>
          <ul>
            <li>Drug discovery (AI-generated medicines)</li>
            <li>Battery material design</li>
            <li>Hazardous chemical prediction</li>
          </ul>

          <h4>Mini Project Idea</h4>
          <p>Build a “Chemical Property Predictor” using ML models.</p>
        </div>
      )}
    </div>

    {/* ✅ ADV 4 */}
    <div className="accordion-item">
      <div className="accordion-title" onClick={() => toggleUnit(103)}>
        <h3>4️⃣ Robotics in Chemical Labs</h3>
        <span>{openUnit === 103 ? "▲" : "▼"}</span>
      </div>

      {openUnit === 103 && (
        <div className="accordion-content">
          <h4>How robots help?</h4>
          <ul>
            <li>Automatic titration & mixing</li>
            <li>Temperature-controlled reactions</li>
            <li>Chemical transport robots in factories</li>
          </ul>

          <h4>CS/IT Role</h4>
          <ul>
            <li>Microcontroller programming (Arduino, ESP32)</li>
            <li>Automation scripts</li>
            <li>Sensors + AI integration</li>
          </ul>

          <h4>Mini Project Idea</h4>
          <p>Arduino-based “Automatic Chemical Mixer”.</p>
        </div>
      )}
    </div>

    {/* ✅ ADV 5 */}
    <div className="accordion-item">
      <div className="accordion-title" onClick={() => toggleUnit(104)}>
        <h3>5️⃣ Data Science in Chemistry</h3>
        <span>{openUnit === 104 ? "▲" : "▼"}</span>
      </div>

      {openUnit === 104 && (
        <div className="accordion-content">
          <h4>Where Data Science is used?</h4>
          <ul>
            <li>Chemical production optimization</li>
            <li>Predicting corrosion patterns</li>
            <li>Tracking industrial emissions</li>
            <li>Material property prediction</li>
          </ul>

          <h4>Technologies</h4>
          <ul>
            <li>Python (Pandas, NumPy, Scikit-Learn)</li>
            <li>MATLAB simulations</li>
            <li>Big data tools</li>
          </ul>

          <h4>Mini Project Idea</h4>
          <p>“Corrosion Prediction System using Machine Learning”.</p>
        </div>
      )}
    </div>

  </div>
</section>

    </div>
  );
}
