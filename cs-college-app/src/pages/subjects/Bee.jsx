import React, { useState } from "react";
import "../lessons.css";

export default function Bee() {
  const [openUnit, setOpenUnit] = useState(null);
  const toggleUnit = (id) => {
    setOpenUnit(openUnit === id ? null : id);
  };

  return (
    <div className="lessons-page animate-slide">
      <button className="btn ghost" onClick={() => window.history.back()}>
        ← Back to Subjects
      </button>

      <h2>⚡ Basic Electrical & Electronics Engineering (BT-104)</h2>
      <p>
        This subject introduces the fundamentals of electrical and electronic 
        engineering — covering DC/AC circuits, machines, transformers, and 
        digital logic essential for every engineer.
      </p>

      {/* ✅ Accordion Units */}
      <div className="accordion">

        {/* ✅ Unit 1 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(1)}>
            <h3>Unit 1: D.C. Circuits</h3>
            <span>{openUnit === 1 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 1 && (
            <div className="accordion-content">
              <h4>Topics Covered</h4>
              <ul>
                <li>Voltage & current sources (dependent/independent)</li>
                <li>Source conversion (Voltage ↔ Current source)</li>
                <li>Ohm's Law & basic circuit laws</li>
                <li>Kirchhoff’s Current & Voltage Laws (KCL/KVL)</li>
                <li>Superposition Theorem</li>
                <li>Thevenin’s Theorem</li>
                <li>Mesh & Nodal Analysis</li>
                <li>Star–Delta Transformations</li>
              </ul>

              <h4>Applications</h4>
              <ul>
                <li>Used in power supply circuits</li>
                <li>Battery & UPS system analysis</li>
                <li>Electronic device current flow modeling</li>
              </ul>

              <h4>Example</h4>
              <p>Solve current through a resistor using Thevenin’s equivalent.</p>
            </div>
          )}
        </div>

        {/* ✅ Unit 2 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(2)}>
            <h3>Unit 2: A.C. Circuits</h3>
            <span>{openUnit === 2 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 2 && (
            <div className="accordion-content">
              <h4>Topics Covered</h4>
              <ul>
                <li>Generation of AC voltage</li>
                <li>RMS, Average, Form & Peak Factor</li>
                <li>Phasor representation of AC quantities</li>
                <li>Impedance & Admittance</li>
                <li>Power Factor, Active & Reactive Power</li>
                <li>R-L, R-C, R-L-C series & parallel circuits</li>
                <li>Three-phase AC systems</li>
                <li>Balanced & Unbalanced loads</li>
                <li>Star–Delta connections</li>
              </ul>

              <h4>Real Life Applications</h4>
              <ul>
                <li>Household wiring</li>
                <li>Industrial machines</li>
                <li>Electric power transmission</li>
              </ul>
            </div>
          )}
        </div>

        {/* ✅ Unit 3 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(3)}>
            <h3>Unit 3: Magnetic Circuits & Transformers</h3>
            <span>{openUnit === 3 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 3 && (
            <div className="accordion-content">
              <h4>Topics Covered</h4>
              <ul>
                <li>Magnetic flux, flux density, permeability</li>
                <li>Magnetization curves</li>
                <li>Self & mutual inductance</li>
                <li>Electromagnetic Induction – Faraday & Lenz law</li>
                <li>Induced EMF equation</li>
                <li>Transformers: construction, principle, EMF equation</li>
                <li>Phasor diagram</li>
                <li>Voltage regulation & efficiency</li>
                <li>Open & Short Circuit tests</li>
              </ul>

              <h4>Applications</h4>
              <ul>
                <li>Mobile chargers</li>
                <li>Power distribution</li>
                <li>High voltage substations</li>
              </ul>
            </div>
          )}
        </div>

        {/* ✅ Unit 4 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(4)}>
            <h3>Unit 4: Electrical Machines</h3>
            <span>{openUnit === 4 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 4 && (
            <div className="accordion-content">
              <h4>Topics Covered</h4>
              <ul>
                <li>DC Machines – motor & generator</li>
                <li>Induction Motors (Slip, Torque–Slip Curve)</li>
                <li>Synchronous Machines</li>
                <li>Losses in electrical machines</li>
                <li>Applications in industries</li>
              </ul>

              <h4>Examples</h4>
              <p>3-phase induction motor working & speed control.</p>
            </div>
          )}
        </div>

        {/* ✅ Unit 5 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(5)}>
            <h3>Unit 5: Basic Electronics</h3>
            <span>{openUnit === 5 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 5 && (
            <div className="accordion-content">
              <h4>Topics Covered</h4>
              <ul>
                <li>Number systems & conversions</li>
                <li>Boolean Algebra</li>
                <li>Logic Gates</li>
                <li>Half & Full Adders</li>
                <li>R-S & J-K Flip Flops</li>
                <li>Semiconductors</li>
                <li>Diodes & V-I characteristics</li>
                <li>BJT configurations (CE, CB, CC)</li>
              </ul>

              <h4>CS/IT Importance</h4>
              <p>Digital circuits form the base of CPUs, RAM, GPUs, logic chips.</p>
            </div>
          )}
        </div>
      </div>

      {/* ✅ CS Advanced Section */}
      <section className="advanced-section">
        <h2>💡 Why Electrical & Electronics Matter in CS/IT</h2>

        <div className="accordion">

          <div className="accordion-item">
            <div className="accordion-title" onClick={() => toggleUnit(101)}>
              <h3>1️⃣ Circuit Logic → CPU Design</h3>
              <span>{openUnit === 101 ? "▲" : "▼"}</span>
            </div>

            {openUnit === 101 && (
              <div className="accordion-content">
                <p>
                  Logic gates, flip-flops, registers, multiplexers — all these are 
                  used to design processors (Intel, AMD, ARM).
                </p>
              </div>
            )}
          </div>

          <div className="accordion-item">
            <div className="accordion-title" onClick={() => toggleUnit(102)}>
              <h3>2️⃣ IoT & Embedded Systems</h3>
              <span>{openUnit === 102 ? "▲" : "▼"}</span>
            </div>

            {openUnit === 102 && (
              <div className="accordion-content">
                <p>
                  Knowledge of sensors, circuits, microcontrollers helps CS/IT
                  students build IoT devices and automation systems.
                </p>
              </div>
            )}
          </div>

          <div className="accordion-item">
            <div className="accordion-title" onClick={() => toggleUnit(103)}>
              <h3>3️⃣ Robotics & Automation</h3>
              <span>{openUnit === 103 ? "▲" : "▼"}</span>
            </div>

            {openUnit === 103 && (
              <div className="accordion-content">
                <p>
                  Motors, controllers, and sensors are the heart of robotics.
                  Electrical knowledge + CS coding = real robots.
                </p>
              </div>
            )}
          </div>

        </div>
      </section>
    </div>
  );
}
