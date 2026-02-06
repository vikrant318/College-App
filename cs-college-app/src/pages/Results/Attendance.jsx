import React, { useEffect, useState } from "react";
import { getFirestore, collection, addDoc, getDocs } from "firebase/firestore";
import { jsPDF } from "jspdf";
import "jspdf-autotable";
import { useAuth } from "../../firebase/AuthContext";
import "./Attendance.css"

export default function Results() {
  const db = getFirestore();
  const { user } = useAuth();

  const [results, setResults] = useState([]);
  const [newResult, setNewResult] = useState({
    studentName: "",
    rollNo: "",
    subject: "",
    marks: "",
    grade: "",
  });

  const [loading, setLoading] = useState(false);

  // 🔹 Fetch results from Firestore
  useEffect(() => {
    const fetchResults = async () => {
      setLoading(true);
      try {
        const querySnapshot = await getDocs(collection(db, "results"));
        const data = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setResults(data);
      } catch (err) {
        console.error("Error fetching results:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, [db]);

  // 🔹 Add new result (for teacher/admin)
  const handleAddResult = async (e) => {
    e.preventDefault();
    if (!newResult.studentName || !newResult.subject || !newResult.marks)
      return alert("Please fill all required fields!");

    try {
      await addDoc(collection(db, "results"), newResult);
      alert("Result added successfully!");
      setNewResult({
        studentName: "",
        rollNo: "",
        subject: "",
        marks: "",
        grade: "",
      });
    } catch (err) {
      console.error("Error adding result:", err);
      alert("Error adding result.");
    }
  };

  // 🔹 Generate PDF report
  const generatePDF = () => {
    const doc = new jsPDF();
    doc.text("Student Results Report", 14, 16);

    const tableData = results.map((r) => [
      r.studentName,
      r.rollNo,
      r.subject,
      r.marks,
      r.grade,
    ]);

    doc.autoTable({
      head: [["Name", "Roll No", "Subject", "Marks", "Grade"]],
      body: tableData,
      startY: 25,
    });

    doc.save("Results_Report.pdf");
  };

  return (
    <div className="results-page">
      <div className="page-marker">PAGE: Results</div>
      <h2>📊 Student Results</h2>
      <p>
        Teachers can enter and update results. Students can view and export
        their marks in PDF.
      </p>

      {/* 🧾 Add Result Section */}
      <div className="add-result-box">
        <h3>Add New Result</h3>
        <form className="add-result-form" onSubmit={handleAddResult}>
          <div className="form-row">
            <input
              type="text"
              placeholder="Student Name"
              value={newResult.studentName}
              onChange={(e) =>
                setNewResult({ ...newResult, studentName: e.target.value })
              }
              required
            />
            <input
              type="text"
              placeholder="Roll No"
              value={newResult.rollNo}
              onChange={(e) =>
                setNewResult({ ...newResult, rollNo: e.target.value })
              }
            />
          </div>

          <div className="form-row">
            <input
              type="text"
              placeholder="Subject"
              value={newResult.subject}
              onChange={(e) =>
                setNewResult({ ...newResult, subject: e.target.value })
              }
              required
            />
            <input
              type="number"
              placeholder="Marks"
              value={newResult.marks}
              onChange={(e) =>
                setNewResult({ ...newResult, marks: e.target.value })
              }
              required
            />
          </div>

          <div className="form-row">
            <input
              type="text"
              placeholder="Grade (A, B, C...)"
              value={newResult.grade}
              onChange={(e) =>
                setNewResult({ ...newResult, grade: e.target.value })
              }
            />
            <button type="submit">Add Result</button>
          </div>
        </form>
      </div>

      {/* 📋 Results Table */}
      <div className="results-table">
        <h3>All Results</h3>
        {loading ? (
          <p>Loading results...</p>
        ) : results.length === 0 ? (
          <p>No results found.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Roll No</th>
                <th>Subject</th>
                <th>Marks</th>
                <th>Grade</th>
              </tr>
            </thead>
            <tbody>
              {results.map((r) => (
                <tr key={r.id}>
                  <td>{r.studentName}</td>
                  <td>{r.rollNo}</td>
                  <td>{r.subject}</td>
                  <td>{r.marks}</td>
                  <td>{r.grade}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* 📤 Export Button */}
      <div className="export-section">
        <button onClick={generatePDF} className="export-btn">
          Export as PDF
        </button>
      </div>
    </div>
  );
}
