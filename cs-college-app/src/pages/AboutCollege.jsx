import React from "react";
import "./AboutCollege.css";

const AboutCollege = () => {
  return (
    <div className="about-page">
      {/* Banner Section */}
      <div className="about-banner">
        <h1>About Takshshila Institute of Engineering & Technology</h1>
      </div>

      {/* Overview Section */}
      <div className="about-container">
        <h2>🏫 College Overview</h2>
        <p>
          <strong>Takshshila Institute of Engineering & Technology (TIET)</strong>,
          established in <strong>2004</strong>, is a premier institution located in
          Jabalpur, Madhya Pradesh. The institute is approved by{" "}
          <strong>AICTE, New Delhi</strong> and affiliated to{" "}
          <strong>Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV), Bhopal</strong>.
        </p>
        <p>
          TIET is known for its modern infrastructure, skilled faculty, and focus
          on holistic development. Our mission is to produce competent engineers,
          innovators, and leaders with ethical values and technical excellence.
        </p>

        {/* Courses Offered */}
        <h3>🎓 Courses Offered</h3>
        <ul>
          <li>
            <strong>B.Tech:</strong> Computer Science, Civil, Mechanical, Electrical,
            Electronics & Communication Engineering
          </li>
          <li>
            <strong>M.Tech:</strong> Computer Science, Thermal Engineering, Structural Engineering
          </li>
          <li>
            <strong>Polytechnic Diploma:</strong> Civil, Electrical, Mechanical
          </li>
          <li>
            <strong>MBA:</strong> Master of Business Administration
          </li>
        </ul>

        {/* Admission Criteria */}
        <h3>📝 Admission Criteria</h3>
        <p>
          Admission to TIET is based on merit and entrance examinations. 
          Candidates must have passed <strong>10+2</strong> with Physics, Mathematics, 
          and one of Chemistry / Biology / Computer Science. 
          Admissions are conducted through <strong>JEE (Main)</strong> and 
          <strong> DTE Bhopal</strong> seat allocation.
        </p>

        {/* Admission Procedure */}
        <h3>📚 Admission Procedure</h3>
        <h4>✅ B.Tech. (4-Year Degree Course)</h4>
        <ul>
          <li>10+2 with Physics, Mathematics, and Chemistry/Biology/Computer Science/Biotechnology.</li>
          <li>Minimum 45% (General) & 40% (OBC/SC/ST).</li>
          <li>Admission via <strong>JEE (Main)</strong> and <strong>DTE Bhopal</strong>.</li>
        </ul>

        <h4>✅ Polytechnic, MBA & M.Tech.</h4>
        <ul>
          <li>Polytechnic: 10th pass with 35% marks and PPT exam.</li>
          <li>MBA: Graduation with 50% (Gen) & 45% (OBC/SC/ST).</li>
          <li>M.Tech: B.E/B.Tech. with 50% (Gen) & 45% (OBC/SC/ST).</li>
        </ul>

        <h3>🧾 Documents Required</h3>
        <ul>
          <li>10th, 12th, Diploma, or Graduation Marksheets</li>
          <li>JEE/PPT Scorecard (if applicable)</li>
          <li>Caste, Domicile & Income Certificates (if applicable)</li>
          <li>Transfer & Migration Certificates</li>
          <li>4–6 Passport Photos</li>
        </ul>

        {/* Departments & HODs */}
        <h3>👨‍🏫 Departments & HODs</h3>
        <table className="hod-table">
          <thead>
            <tr>
              <th>Department</th>
              <th>Head of Department (HOD)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Computer Science & Engineering</td><td>Dr. Shobhit Verma</td></tr>
            <tr><td>Mechanical Engineering</td><td>Prof. R.K. Sharma</td></tr>
            <tr><td>Civil Engineering</td><td>Prof. Pooja Tiwari</td></tr>
            <tr><td>Electrical Engineering</td><td>Prof. Sandeep Patel</td></tr>
            <tr><td>Electronics & Communication</td><td>Dr. Neelam Gupta</td></tr>
            <tr><td>MBA</td><td>Prof. Meenakshi Dubey</td></tr>
          </tbody>
        </table>

        {/* Branch Information */}
        <h2>💼 Department Highlights</h2>

        {/* CSE */}
        <section className="branch-section">
          <h3>💻 B.Tech – Computer Science & Engineering</h3>
          <p>
            The <strong>CSE Department</strong> focuses on software development, AI, 
            cybersecurity, cloud computing, and big data analytics. 
            It prepares students for roles in IT, fintech, e-commerce, and automation.
          </p>
          <p>
            <strong>Head of Department:</strong> Dr. Shobhit Verma (Ph.D, 19 years experience) – 
            expert in AI, ML, Cloud, and Cybersecurity. Under his guidance, the department has
            built strong research and industry collaborations.
          </p>
        </section>

        {/* Mechanical */}
        <section className="branch-section">
          <h3>⚙️ B.Tech – Mechanical Engineering</h3>
          <p>
            Focuses on design, thermal systems, manufacturing, and robotics. 
            Students gain hands-on experience through workshops and industrial projects.
          </p>
          <p>
            <strong>HOD:</strong> Prof. R.K. Sharma – expert in Thermal and Production Engineering.
          </p>
        </section>

        {/* Civil */}
        <section className="branch-section">
          <h3>🏗️ B.Tech – Civil Engineering</h3>
          <p>
            Specializes in structural, environmental, and transportation engineering.
            The department emphasizes sustainable infrastructure and smart city design.
          </p>
          <p>
            <strong>HOD:</strong> Prof. Pooja Tiwari – experienced in Structural Design and Hydrology.
          </p>
        </section>

        {/* Electrical */}
        <section className="branch-section">
          <h3>🔌 B.Tech – Electrical Engineering</h3>
          <p>
            Covers power systems, control, renewable energy, and electrical machines.
            Students work on real-world projects in automation and smart grids.
          </p>
          <p>
            <strong>HOD:</strong> Prof. Sandeep Patel – specializes in Power Electronics and Energy Systems.
          </p>
        </section>

        {/* ECE */}
        <section className="branch-section">
          <h3>📡 B.Tech – Electronics & Communication Engineering</h3>
          <p>
            Deals with embedded systems, communication networks, and IoT. 
            The department focuses on digital electronics, signal processing, and VLSI design.
          </p>
          <p>
            <strong>HOD:</strong> Dr. Neelam Gupta – Ph.D in Communication Systems with 15+ years of teaching experience.
          </p>
        </section>

        {/* MBA */}
        <section className="branch-section">
          <h3>💼 Master of Business Administration (MBA)</h3>
          <p>
            The MBA program prepares students for leadership roles in business, marketing, finance, and entrepreneurship.
          </p>
          <p>
            <strong>HOD:</strong> Prof. Meenakshi Dubey – expert in Strategic Management and Human Resources.
          </p>
        </section>

        {/* Vision & Mission */}
        <h3>🌟 Vision & Mission</h3>
        <p>
          <strong>Vision:</strong> To emerge as a center of excellence in engineering,
          technology, and management, developing technically competent and socially responsible professionals.
        </p>
        <p>
          <strong>Mission:</strong> To provide quality education, encourage innovation,
          and promote research to meet global industry challenges.
        </p>

        {/* Contact Info */}
        <h3>📍 Contact Information</h3>
        <p>
          <strong>Address:</strong> Sharda Mandir Road, Madan Mahal, Jabalpur (M.P.) - 482002<br />
          <strong>Phone:</strong> 0761-2441353, 9977669090, 7987107850<br />
          <strong>Email:</strong> takshshila.ac.in@gmail.com<br />
          <strong>Website:</strong> www.takshshila.ac.in
        </p>
      </div>
    </div>
  );
};

export default AboutCollege;
