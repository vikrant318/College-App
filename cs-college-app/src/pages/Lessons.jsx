import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Lessons.css";

export default function Lessons() {
  const [selectedSemester, setSelectedSemester] = useState(null);

  // 📘 8 Semesters × Subjects + Aptitude/Reasoning Topics
  const courseData = {
    "1st Semester": [
      { id: "BT101", name: "Engineering Chemistry", link: "/lessons/chemistry" },
      { id: "SUB2", name: "Mathematics I",link : "/lessons/mathematics1" },
      
      { id: "SUB3", name: "English Communication" , link: "/lessons/englishcomm"},
      { id: "SUB4", name: "Basic Electrical Engineering" ,link : "/lessons/bee" },
      { id: "SUB5", name: "Engineering Graphics" , link : "/lessons/engggraphics"},
      { id: "CS", name: "C Programming - Basics to Advance" ,link: "/lessons/c"},
      { id: "CS", name: "C++ Programming - Basics to Advance" ,link: "/lessons/cpp" },
      { id: "APT1", name: "Reasoning - Basics (Chapter 1)", link: "/lessons/reasoning" },
      { id: "APT1", name: "Aptitube - Basics (Chapter 1)" ,link: "/lessons/aptitude" },
    ],
    

    "2nd Semester": [
      { id: "SUB6", name: "Engineering Physics" },
      { id: "SUB7", name: "Mathematics II" },
      { id: "SUB8", name: "Basic Machanical Engineering" },
      { id: "SUB9", name: "Basic Civil Engineering & Machanics" },
      { id: "SUB10", name: "Basic Computer Engineering" },
      { id: "APT2", name: "Aptitude & Reasoning - Logical Puzzles" },
    ],

    "3rd Semester": [
      { id: "SUB11", name: " Energy & Environmental Engineering"},
      { id: "SUB12", name: "Discrete Structure" },
      { id: "SUB13", name: "Data Structure" },
      { id: "SUB14", name: "Digital Systems" },
      { id: "SUB15", name: "Object Oriented Programming & Methodology" },
      { id: "APT3", name: "Aptitude & Reasoning - Quantitative Basics" },
    ],

    "4th Semester": [
      { id: "SUB16", name: "Mathematics- III" },
      { id: "SUB17", name: "Analysis Design of Algorithm" },
      { id: "SUB18", name: "Software Engineering" },
      { id: "SUB19", name: "Computer Org. & Architecture" },
      { id: "SUB20", name: "Operating Systems" },
      { id: "APT4", name: "Aptitude & Reasoning - Arithmetic Practice" },
    ],

    "5th Semester": [
      { id: "SUB21", name: "Theory of Computation" },
      { id: "SUB22", name: " Database Management Systems" },
      { id: "SUB23", name: "Data Analytics" },
      { id: "SUB24", name: "Cyber Security" },
      { id: "SUB25", name: "Internet and Web Technology" },
      { id: "APT5", name: "Aptitude & Reasoning - Data Interpretation" },
    ],

    "6th Semester": [
      { id: "SUB26", name: "Machine Learning" },
      { id: "SUB27", name: "Computer Networks" },
      { id: "SUB28", name: "Advanced Computer Architecture" },
      { id: "SUB29", name: "Project Management" },
      { id: "SUB30", name: "Mobile App Development" },
      { id: "APT6", name: "Aptitude & Reasoning - Advanced Puzzles" },
    ],

    "7th Semester": [
      { id: "SUB31", name: "Deep Learning" },
      { id: "SUB32", name: "Big Data" },
      { id: "SUB33", name: "Blockchain Technology" },
      { id: "SUB34", name: "Ethical Hacking" },
      { id: "SUB35", name: "Research Project I" },
      { id: "APT7", name: "Aptitude & Reasoning - Coding & Logic" },
    ],

    "8th Semester": [
      { id: "SUB36", name: "Cloud Infrastructure" },
      { id: "SUB37", name: "Augmented & Virtual Reality" },
      { id: "SUB38", name: "Entrepreneurship" },
      { id: "SUB39", name: "Research Project II" },
      { id: "SUB40", name: "Industrial Training" },
      { id: "APT8", name: "Aptitude & Reasoning - Placement Level" },
    ],
  };

  // 🟢 Step 1: Show Semester List
  if (!selectedSemester) {
    return (
      <div className="lessons-page">
        <h2>📘 Computer Science Course List</h2>
        <p>Select a semester to view subjects:</p>
        <div className="lessons-grid">
          {Object.keys(courseData).map((sem) => (
            <article key={sem} className="lesson-card">
              <h3>{sem}</h3>
              <button className="btn" onClick={() => setSelectedSemester(sem)}>
                Open
              </button>
            </article>
          ))}
        </div>
      </div>
    );
  }

  // 🟢 Step 2: Show Subjects of Selected Semester
  return (
    <div className="lessons-page">
      <button className="btn ghost" onClick={() => setSelectedSemester(null)}>
        ← Back to Semesters
      </button>
      <h2>{selectedSemester} Subjects</h2>
      <div className="lessons-grid">
        {courseData[selectedSemester].map((subj) => (
          <article key={subj.id} className="lesson-card">
            <h3>{subj.name}</h3>
            {subj.link ? (
              <Link to={subj.link} className="btn">
                Learn
              </Link>
            ) : (
              <button className="btn" onClick={() => alert("Coming Soon!")}>
                Learn
              </button>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
