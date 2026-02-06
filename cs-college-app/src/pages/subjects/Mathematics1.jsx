import React, { useState } from "react";
import "../lessons.css";

export default function Mathematics1() {
  const [openUnit, setOpenUnit] = useState(null);
  const toggleUnit = (id) => setOpenUnit(openUnit === id ? null : id);

  return (
    <div className="lessons-page animate-slide">

      <button className="btn ghost" onClick={() => window.history.back()}>
        ← Back to Subjects
      </button>

      <h2>🧮 BT-102 Engineering Mathematics – I</h2>
      <p>
        This course covers Calculus, Sequences, Series, Vectors, and Matrices.
        These concepts form the mathematical backbone of engineering and modern
        computer science.
      </p>

      {/* ✅ Accordion */}
      <div className="accordion">

        {/* ✅ Unit 1 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(1)}>
            <h3>Unit 1: Calculus (Part 1)</h3>
            <span>{openUnit === 1 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 1 && (
            <div className="accordion-content">

              <h4>Topics Covered</h4>
              <ul>
                <li>Rolle’s Theorem</li>
                <li>Mean Value Theorem (MVT, Cauchy MVT)</li>
                <li>Maclaurin & Taylor Series expansion</li>
                <li>Taylor’s theorem for two variables</li>
                <li>Partial differentiation</li>
                <li>Maxima & Minima (2 and 3 variables)</li>
                <li>Lagrange’s Multipliers</li>
              </ul>

              <h4>Example Problem</h4>
              <p><strong>Expand:</strong> sin(x) using Maclaurin Series</p>
              <p>sin(x) = x − x³/3! + x⁵/5! − ...</p>

              <h4>Why Important</h4>
              <p>
                This unit helps understand optimization and approximation.
                These are heavily used in machine learning and numerical analysis.
              </p>

            </div>
          )}
        </div>

        {/* ✅ Unit 2 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(2)}>
            <h3>Unit 2: Calculus (Part 2)</h3>
            <span>{openUnit === 2 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 2 && (
            <div className="accordion-content">

              <h4>Topics Covered</h4>
              <ul>
                <li>Definite integral as limit of a sum</li>
                <li>Beta & Gamma Functions</li>
                <li>Surface Area & Volume using integrals</li>
                <li>Multiple integrals</li>
                <li>Change of order of integration (dx dy ↔ dy dx)</li>
              </ul>

              <h4>Formula Box</h4>
              <p>
                Γ(n) = (n − 1)!  
                <br />
                β(x, y) = Γ(x)Γ(y) / Γ(x + y)
              </p>

              <h4>Why Important</h4>
              <p>
                Used in probability distributions, machine learning models,
                and physics-based simulations.
              </p>

            </div>
          )}
        </div>

        {/* ✅ Unit 3 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(3)}>
            <h3>Unit 3: Sequences & Series</h3>
            <span>{openUnit === 3 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 3 && (
            <div className="accordion-content">

              <h4>Topics Covered</h4>
              <ul>
                <li>Tests of convergence (Ratio, Root, Comparison)</li>
                <li>Power series & Taylor Series</li>
                <li>Series of exp(x), log(x), sin(x), cos(x)</li>
                <li>Fourier Series (Half-range sine/cosine)</li>
                <li>Parseval’s Theorem</li>
              </ul>

              <h4>Example</h4>
              <p>
                Fourier series is used in audio processing, JPEG compression,
                and signal reconstruction.
              </p>

            </div>
          )}
        </div>

        {/* ✅ Unit 4 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(4)}>
            <h3>Unit 4: Vector Spaces</h3>
            <span>{openUnit === 4 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 4 && (
            <div className="accordion-content">

              <h4>Topics Covered</h4>
              <ul>
                <li>Vector space & subspace</li>
                <li>Linear combinations</li>
                <li>Linear dependence & independence</li>
                <li>Basis & dimension</li>
                <li>Linear transformations</li>
              </ul>

              <h4>Why Important</h4>
              <p>
                Core concept of AI/ML:  
                Data → Vectors  
                Features → Vector space  
              </p>

            </div>
          )}
        </div>

        {/* ✅ Unit 5 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(5)}>
            <h3>Unit 5: Matrices</h3>
            <span>{openUnit === 5 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 5 && (
            <div className="accordion-content">

              <h4>Topics Covered</h4>
              <ul>
                <li>Rank of Matrix</li>
                <li>Simultaneous equations (Gauss method)</li>
                <li>Eigenvalues & Eigenvectors</li>
                <li>Diagonalization of matrices</li>
                <li>Cayley–Hamilton theorem</li>
              </ul>

              <h4>Example</h4>
              <p>
                Eigenvectors are used in:  
                • Google PageRank  
                • PCA (Data reduction)  
                • Facial Recognition  
              </p>

            </div>
          )}
        </div>

      </div>

      {/* ✅ Advanced CS/IT Section */}
      <section className="advanced-section">
        <h2>💡 Advanced Applications for CS/IT Students</h2>

        <div className="accordion">

          {/* Topic A */}
          <div className="accordion-item">
            <div className="accordion-title" onClick={() => toggleUnit(101)}>
              <h3>1️⃣ Calculus in Machine Learning</h3>
              <span>{openUnit === 101 ? "▲" : "▼"}</span>
            </div>

            {openUnit === 101 && (
              <div className="accordion-content">
                <p>
                  Gradient Descent, optimization, loss minimization — all rely on derivatives.
                </p>
              </div>
            )}
          </div>

          {/* Topic B */}
          <div className="accordion-item">
            <div className="accordion-title" onClick={() => toggleUnit(102)}>
              <h3>2️⃣ Matrices in 3D Graphics</h3>
              <span>{openUnit === 102 ? "▲" : "▼"}</span>
            </div>

            {openUnit === 102 && (
              <div className="accordion-content">
                <p>
                  Used for rotation, scaling, projection in games, AR/VR, and simulation engines.
                </p>
              </div>
            )}
          </div>

          {/* Topic C */}
          <div className="accordion-item">
            <div className="accordion-title" onClick={() => toggleUnit(103)}>
              <h3>3️⃣ Vector Spaces in AI</h3>
              <span>{openUnit === 103 ? "▲" : "▼"}</span>
            </div>

            {openUnit === 103 && (
              <div className="accordion-content">
                <p>
                  Data embedding, word vectors, and neural networks rely heavily on vector algebra.
                </p>
              </div>
            )}
          </div>

        </div>
      </section>
    </div>
  );
}
