import React, { useState } from "react";
import "../Lessons.css";

export default function C() {
  const [openUnit, setOpenUnit] = useState(null);
  const toggleUnit = (id) => setOpenUnit(openUnit === id ? null : id);

  return (
    <div className="lessons-page animate-slide">

      <button className="btn ghost" onClick={() => window.history.back()}>
        ← Back
      </button>

      <h2>💻 C Programming (Basic to Advanced)</h2>
      <p>
        C is the foundation of all modern programming languages. It gives you 
        full control over memory, performance, and system-level programming.
      </p>

      <div className="accordion">

        {/* ✅ UNIT 1 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(1)}>
            <h3>Unit 1: Introduction to C</h3>
            <span>{openUnit === 1 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 1 && (
            <div className="accordion-content">
              <h4>Topics Covered</h4>
              <ul>
                <li>History of C, Features, Application</li>
                <li>Structure of a C Program</li>
                <li>Compiler, Interpreter, Linker, Loader</li>
                <li>Variables, Constants, Data Types</li>
              </ul>

              <h4>Example Program</h4>
              <pre className="code-block">
{`#include <stdio.h>
int main() {
    printf("Hello C");
    return 0;
}`}
              </pre>

              <h4>Output</h4>
              <pre className="code-block">Hello C</pre>

              <h4>Why Important</h4>
              <p>
                This is the foundation of learning any programming language.
              </p>
            </div>
          )}
        </div>

        {/* ✅ UNIT 2 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(2)}>
            <h3>Unit 2: Control Statements</h3>
            <span>{openUnit === 2 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 2 && (
            <div className="accordion-content">
              <h4>Topics Covered</h4>
              <ul>
                <li>If-else, nested if</li>
                <li>Loops: for, while, do-while</li>
                <li>Switch case</li>
                <li>Break, continue</li>
              </ul>

              <h4>Example</h4>
              <pre className="code-block">
{`for(int i=1; i<=5; i++){
    printf("%d ", i);
}`}
              </pre>

              <h4>Output</h4>
              <pre className="code-block">1 2 3 4 5</pre>
            </div>
          )}
        </div>

        {/* ✅ UNIT 3 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(3)}>
            <h3>Unit 3: Functions & Arrays</h3>
            <span>{openUnit === 3 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 3 && (
            <div className="accordion-content">
              <h4>Topics Covered</h4>
              <ul>
                <li>User defined functions</li>
                <li>Call by value & reference</li>
                <li>Recursion</li>
                <li>1D & 2D arrays</li>
              </ul>

              <h4>Example</h4>
              <pre className="code-block">
{`int sum(int a, int b){
  return a+b;
}`}
              </pre>

              <h4>Array Example</h4>
              <pre className="code-block">
{`int arr[5] = {1,2,3,4,5};`}
              </pre>
            </div>
          )}
        </div>

        {/* ✅ UNIT 4 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(4)}>
            <h3>Unit 4: Pointers & Strings</h3>
            <span>{openUnit === 4 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 4 && (
            <div className="accordion-content">
              <h4>Topics Covered</h4>
              <ul>
                <li>Pointer basics</li>
                <li>Pointer arithmetic</li>
                <li>Strings (char arrays)</li>
                <li>String functions: strcpy, strlen, strcmp</li>
              </ul>

              <h4>Pointer Example</h4>
              <pre className="code-block">
{`int a = 10;
int *p = &a;
printf("%d", *p);`}
              </pre>

              <h4>Output</h4>
              <pre className="code-block">10</pre>
            </div>
          )}
        </div>

        {/* ✅ UNIT 5 */}
        <div className="accordion-item">
          <div className="accordion-title" onClick={() => toggleUnit(5)}>
            <h3>Unit 5: Structures & File Handling</h3>
            <span>{openUnit === 5 ? "▲" : "▼"}</span>
          </div>

          {openUnit === 5 && (
            <div className="accordion-content">
              <h4>Topics Covered</h4>
              <ul>
                <li>Structure & union</li>
                <li>Nested structure</li>
                <li>File operations: read, write, append</li>
                <li>fopen, fclose, fprintf, fscanf</li>
              </ul>

              <h4>File Example</h4>
              <pre className="code-block">
{`FILE *fp = fopen("data.txt", "w");
fprintf(fp, "Hello file");
fclose(fp);`}
              </pre>
            </div>
          )}
        </div>

      </div>

      {/* ✅ ADVANCED SECTION */}
      <section className="advanced-section">
        <h2>🔥 Advanced Concepts for CS/IT Students</h2>

        <div className="accordion">

          {/* ✅ ADV 1 */}
          <div className="accordion-item">
            <div className="accordion-title" onClick={() => toggleUnit(101)}>
              <h3>1️⃣ Memory Management</h3>
              <span>{openUnit === 101 ? "▲" : "▼"}</span>
            </div>

            {openUnit === 101 && (
              <div className="accordion-content">
                <p>
                  malloc(), calloc(), realloc(), free() are used to manage heap memory.
                </p>
                <pre className="code-block">
{`int *p = malloc(5 * sizeof(int));`}
                </pre>
              </div>
            )}
          </div>

          {/* ✅ ADV 2 */}
          <div className="accordion-item">
            <div className="accordion-title" onClick={() => toggleUnit(102)}>
              <h3>2️⃣ Data Structures in C</h3>
              <span>{openUnit === 102 ? "▲" : "▼"}</span>
            </div>

            {openUnit === 102 && (
              <div className="accordion-content">
                <p>Arrays, Linked Lists, Stacks, Queues are implemented using C.</p>
              </div>
            )}
          </div>

          {/* ✅ ADV 3 */}
          <div className="accordion-item">
            <div className="accordion-title" onClick={() => toggleUnit(103)}>
              <h3>3️⃣ C in Operating Systems</h3>
              <span>{openUnit === 103 ? "▲" : "▼"}</span>
            </div>

            {openUnit === 103 && (
              <div className="accordion-content">
                <p>
                  Linux kernel, device drivers, embedded systems — all use C.
                </p>
              </div>
            )}
          </div>

        </div>
      </section>
    </div>
  );
}
