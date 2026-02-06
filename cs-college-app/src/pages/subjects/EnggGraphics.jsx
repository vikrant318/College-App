import React, { useState } from "react";
import "../lessons.css";

export default function EnggGraphics() {
  const [openUnit, setOpenUnit] = useState(null);
  const toggleUnit = (id) => setOpenUnit(openUnit === id ? null : id);

  return (
    <div className="lessons-page animate-slide">
      <button className="btn ghost" onClick={() => window.history.back()}>
        ← Back to Subjects
      </button>

      <h2>📐 Engineering Graphics (BT-105)</h2>
      <p>
        Engineering Graphics builds your ability to visualize objects in 2D/3D,
        create technical drawings, and understand CAD tools used in modern engineering.
      </p>

      {/* ✅ Accordion Units */}
      <div className="accordion">

        {/* ✅ Unit 1 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(1)}>
            <h3>Unit 1: Introduction to Engineering Drawing</h3>
            <span>{openUnit === 1 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 1 && (
            <div className="accordion-content">
              <h4>Topics Covered</h4>
              <ul>
                <li>Principles of Engineering Graphics</li>
                <li>Importance of visualization in engineering</li>
                <li>Lettering & drawing instrument usage</li>
                <li>Conic sections: ellipse, parabola, hyperbola</li>
                <li>Rectangular hyperbola (general method)</li>
                <li>Cycloid, Epicycloid, Hypocycloid, Involute</li>
                <li>Scales: Plain, Diagonal, Vernier</li>
              </ul>

              <h4>Why It Matters</h4>
              <p>Improves visualization and helps convert ideas into clear drawings.</p>
            </div>
          )}
        </div>

        {/* ✅ Unit 2 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(2)}>
            <h3>Unit 2: Orthographic Projections</h3>
            <span>{openUnit === 2 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 2 && (
            <div className="accordion-content">
              <h4>Topics Covered</h4>
              <ul>
                <li>First-angle & Third-angle projection</li>
                <li>Projection of points & lines</li>
                <li>Inclined lines to HP & VP</li>
                <li>Projection of planes</li>
                <li>Use of auxiliary planes</li>
              </ul>

              <h4>Real Life Use</h4>
              <p>Used to create machine part drawings and engineering blueprints.</p>
            </div>
          )}
        </div>

        {/* ✅ Unit 3 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(3)}>
            <h3>Unit 3: Projection of Solids & Floor Plans</h3>
            <span>{openUnit === 3 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 3 && (
            <div className="accordion-content">
              <h4>Topics Covered</h4>
              <ul>
                <li>Projection of cube, prism, cylinder, cone</li>
                <li>Solids inclined to both planes</li>
                <li>Auxiliary views for complex solids</li>
                <li>Basics of architectural floor plan drawing</li>
                <li>Symbols for doors, windows, bathroom fixtures</li>
              </ul>

              <h4>Example</h4>
              <p>Draw top/front view of a frustum of a cone.</p>
            </div>
          )}
        </div>

        {/* ✅ Unit 4 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(4)}>
            <h3>Unit 4: Sections & Development of Solids</h3>
            <span>{openUnit === 4 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 4 && (
            <div className="accordion-content">
              <h4>Topics Covered</h4>
              <ul>
                <li>Sectional views of prisms, cylinders, pyramids, cones</li>
                <li>True shape of sections</li>
                <li>Development of surfaces</li>
                <li>Industrial drawings (pipes, ducts, hoppers)</li>
              </ul>

              <h4>Application</h4>
              <p>Used in sheet metal work, manufacturing, and HVAC duct design.</p>
            </div>
          )}
        </div>

        {/* ✅ Unit 5 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(5)}>
            <h3>Unit 5: Isometric Projections</h3>
            <span>{openUnit === 5 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 5 && (
            <div className="accordion-content">
              <h4>Topics Covered</h4>
              <ul>
                <li>Isometric scale</li>
                <li>Isometric views of simple solids</li>
                <li>Compound solid drawings</li>
                <li>Converting isometric ↔ orthographic</li>
              </ul>

              <h4>Why Important</h4>
              <p>Core concept used in 3D modeling, CAD, and game environments.</p>
            </div>
          )}
        </div>

        {/* ✅ Unit 6 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(6)}>
            <h3>Unit 6: Overview of Computer Graphics</h3>
            <span>{openUnit === 6 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 6 && (
            <div className="accordion-content">
              <h4>Topics Covered</h4>
              <ul>
                <li>CAD menu system & toolbars</li>
                <li>Drawing area, coordinate system</li>
                <li>Zoom, select, erase tools</li>
                <li>Commands: line, trim, move, copy</li>
                <li>Basics of 3D visualization</li>
              </ul>

              <h4>Application</h4>
              <p>Used in AutoCAD, SolidWorks, Fusion 360, Blender, SketchUp.</p>
            </div>
          )}
        </div>

        {/* ✅ Unit 7 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(7)}>
            <h3>Unit 7: Customization & CAD Drawing</h3>
            <span>{openUnit === 7 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 7 && (
            <div className="accordion-content">
              <h4>Topics Covered</h4>
              <ul>
                <li>Setting page size, units, limits</li>
                <li>ISO & ANSI dimensioning standards</li>
                <li>Object snapping & constraints</li>
                <li>Drawing using absolute & relative coordinates</li>
                <li>2D and 3D CAD drafting workflows</li>
              </ul>

              <h4>Practical Skills</h4>
              <p>Students learn professional drafting like real industry engineers.</p>
            </div>
          )}
        </div>

      </div>

      {/* ✅ Advanced CS/IT Section */}
      <section className="advanced-section">
        <h2>💡 Advanced Topics for CS/IT Students</h2>

        <div className="accordion">

          <div className="accordion-item">
            <div className="accordion-title" onClick={() => toggleUnit(101)}>
              <h3>1️⃣ Graphics & Game Engines</h3>
              <span>{openUnit === 101 ? "▲" : "▼"}</span>
            </div>
            {openUnit === 101 && (
              <div className="accordion-content">
                <p>
                  Projection concepts are used in Unity, Unreal Engine, and WebGL
                  for rendering 2D and 3D worlds.
                </p>
              </div>
            )}
          </div>

          <div className="accordion-item">
            <div className="accordion-title" onClick={() => toggleUnit(102)}>
              <h3>2️⃣ 3D Modeling & Simulation</h3>
              <span>{openUnit === 102 ? "▲" : "▼"}</span>
            </div>
            {openUnit === 102 && (
              <div className="accordion-content">
                <p>
                  Concepts of solids, surfaces, and projections help in CAD,
                  robotics simulation, AR/VR, and animation.
                </p>
              </div>
            )}
          </div>

          <div className="accordion-item">
            <div className="accordion-title" onClick={() => toggleUnit(103)}>
              <h3>3️⃣ UI/UX & Data Visualization</h3>
              <span>{openUnit === 103 ? "▲" : "▼"}</span>
            </div>
            {openUnit === 103 && (
              <div className="accordion-content">
                <p>
                  Visual thinking improves dashboard design, website layout, 
                  and interface diagrams used in modern software.
                </p>
              </div>
            )}
          </div>

        </div>
      </section>
    </div>
  );
}
