import React, { useState } from "react";
import "../Lessons.css";

export default function Cpp() {
  const [openUnit, setOpenUnit] = useState(null);
  const toggleUnit = (id) => setOpenUnit(openUnit === id ? null : id);

  return (
    <div className="lessons-page animate-slide">

      <button className="btn ghost" onClick={() => window.history.back()}>
        ← Back to Subjects
      </button>

      <h2>💻 C++ Programming (1st Semester Basics)</h2>
      <p>
        C++ introduces you to structured and object-oriented programming. 
        It builds strong logic, memory understanding, and problem-solving skills.
      </p>

      {/* ✅ Accordion Units */}
      <div className="accordion">

        {/* ✅ Unit 1 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(1)}>
            <h3>Unit 1: Introduction to Programming & C++</h3>
            <span>{openUnit === 1 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 1 && (
            <div className="accordion-content">

              <h4>Topics Covered</h4>
              <ul>
                <li>History of programming languages</li>
                <li>Difference between C and C++</li>
                <li>Structure of a C++ program</li>
                <li>Data types, variables, constants</li>
                <li>Operators: arithmetic, relational, logical, assignment</li>
              </ul>

              <h4>Example Program</h4>
              <pre className="code-block">
{`#include <iostream>
using namespace std;

int main() {
    cout << "Hello C++";
    return 0;
}`}
              </pre>

              <h4>Output</h4>
              <pre className="code-block">Hello C++</pre>

              <h4>Why This Matters</h4>
              <p>It builds the foundation of how programs work internally.</p>
            </div>
          )}
        </div>

        {/* ✅ Unit 2 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(2)}>
            <h3>Unit 2: Input/Output & Control Statements</h3>
            <span>{openUnit === 2 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 2 && (
            <div className="accordion-content">

              <h4>Topics Covered</h4>
              <ul>
                <li>cin, cout, endl</li>
                <li>If-else, nested if</li>
                <li>Switch case</li>
                <li>Loops: for, while, do-while</li>
                <li>Break and continue</li>
              </ul>

              <h4>Example</h4>
              <pre className="code-block">
{`for(int i=1; i<=5; i++){
    cout << i << " ";
}`}
              </pre>

              <h4>Output</h4>
              <pre className="code-block">1 2 3 4 5</pre>

            </div>
          )}
        </div>

        {/* ✅ Unit 3 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(3)}>
            <h3>Unit 3: Functions & Arrays</h3>
            <span>{openUnit === 3 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 3 && (
            <div className="accordion-content">

              <h4>Topics Covered</h4>
              <ul>
                <li>Function definition and declaration</li>
                <li>Call by value</li>
                <li>Recursion basics</li>
                <li>1D and 2D arrays</li>
                <li>Array traversal & input/output</li>
              </ul>

              <h4>Function Example</h4>
              <pre className="code-block">
{`int add(int a, int b){
    return a + b;
}`}
              </pre>

              <h4>Array Example</h4>
              <pre className="code-block">
{`int arr[5] = {1,2,3,4,5};`}
              </pre>

            </div>
          )}
        </div>

        {/* ✅ Unit 4 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(4)}>
            <h3>Unit 4: Pointers & Strings</h3>
            <span>{openUnit === 4 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 4 && (
            <div className="accordion-content">

              <h4>Topics Covered</h4>
              <ul>
                <li>Pointer variables</li>
                <li>Pointer arithmetic</li>
                <li>Character arrays</li>
                <li>String functions: strcpy, strlen, strcmp</li>
              </ul>

              <h4>Pointer Example</h4>
              <pre className="code-block">
{`int x = 10;
int *p = &x;
cout << *p;`}
              </pre>

              <h4>Output</h4>
              <pre className="code-block">10</pre>

            </div>
          )}
        </div>

        {/* ✅ Unit 5 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(5)}>
            <h3>Unit 5: Introduction to OOP</h3>
            <span>{openUnit === 5 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 5 && (
            <div className="accordion-content">

              <h4>What You Learn</h4>
              <ul>
                <li>Classes and objects</li>
                <li>Encapsulation</li>
                <li>Constructor & Destructor (basic)</li>
                <li>Access modifiers: public, private</li>
              </ul>

              <h4>Example</h4>
              <pre className="code-block">
{`class Student {
public:
    string name;
    int age;
};

int main(){
    Student s;
    s.name = "Mayank";
    s.age = 18;
    cout << s.name;
}`}
              </pre>

              <h4>Output</h4>
              <pre className="code-block">Mayank</pre>

            </div>
          )}
        </div>

      </div>

      {/* ✅ Advanced Section */}
      <section className="advanced-section">
        <h2>💡 Real-Life Use of C++</h2>

        <div className="accordion">

          {/* ✅ Topic A */}
          <div className="accordion-item">
            <div className="accordion-title" onClick={() => toggleUnit(101)}>
              <h3>1️⃣ Competitive Programming</h3>
              <span>{openUnit === 101 ? "▲" : "▼"}</span>
            </div>

            {openUnit === 101 && (
              <div className="accordion-content">
                <p>C++ STL makes you unbeatable in coding competitions.</p>
                <ul>
                  <li>vector</li>
                  <li>set</li>
                  <li>map</li>
                  <li>sort()</li>
                </ul>
              </div>
            )}
          </div>

          {/* ✅ Topic B */}
          <div className="accordion-item">
            <div className="accordion-title" onClick={() => toggleUnit(102)}>
              <h3>2️⃣ Game Development & Engines</h3>
              <span>{openUnit === 102 ? "▲" : "▼"}</span>
            </div>

            {openUnit === 102 && (
              <div className="accordion-content">
                <p>Unreal Engine is built using C++ for its performance.</p>
              </div>
            )}
          </div>

          {/* ✅ Topic C */}
          <div className="accordion-item">
            <div className="accordion-title" onClick={() => toggleUnit(103)}>
              <h3>3️⃣ System Programming</h3>
              <span>{openUnit === 103 ? "▲" : "▼"}</span>
            </div>

            {openUnit === 103 && (
              <div className="accordion-content">
                <p>Database engines, Compilers, and OS-level tools rely on C++.</p>
              </div>
            )}
          </div>

        </div>
      </section>

    </div>
  );
}
