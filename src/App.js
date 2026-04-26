import React, { useState } from "react";
import { Typewriter } from "react-simple-typewriter";
import "./App.css";

export default function App() {
  const [filter, setFilter] = useState("ALL");

  return (
    <div className="container">

      {/* HERO */}
      <section className="hero faang-hero">

        <div className="badge">🚀 Open to Opportunities</div>

        <h1>
          <span className="name">Surjani Sen</span>
        </h1>

        <h2 className="typing">
          <Typewriter
            words={[
              "Java Developer",
              "Backend Engineer",
              "React Developer",
              "ECE Engineer"
            ]}
            loop
            cursor
            cursorStyle="|"
            typeSpeed={80}
            deleteSpeed={50}
            delaySpeed={1200}
          />
        </h2>

        <p className="subtitle">
          Final Year B.Tech (ECE) Student passionate about scalable backend systems and real-world applications.

        </p>

        <div className="buttons">
          <a href="https://github.com/surja123003" target="_blank" rel="noreferrer" className="btn">
            GitHub
          </a>

          <a href="mailto:surjanisen2003@gmail.com" className="btn">
            Email
          </a>

          <a
            href="https://drive.google.com/uc?export=download&id=1NW6tuy0qIDEt-kDKZDUE09mCoslzHFrc"
            target="_blank"
            rel="noreferrer"
            className="btn primary"
          >
            📄 Resume
          </a>
        </div>

      </section>

      {/* ABOUT */}
      <section className="section">
        <h2>About Me</h2>
        <p>
          Aspiring Software Developer Engineer undergraduate in ECE with strong foundations in DSA, OOP, DBMS, and Networking. Proficient in Java
          and backend development with experience in REST APIs and scalable systems. Familiar with Operating Systems,
          Linux, TCP/IP, and client-server architecture.
        </p>
      </section>

      {/* SKILLS */}
      <section className="section">
        <h2>Technical Skills</h2>

        <div className="grid">
          <div className="card">Java</div>
          <div className="card">JavaScript</div>
          <div className="card">React</div>
          <div className="card">Node.js</div>
          <div className="card">MySQL</div>
          <div className="card">DSA</div>
          <div className="card">OOPS</div>
          <div className="card">DBMS</div>
        </div>
      </section>

      {/* PROJECTS */}
<section className="section">

  <h2>Projects</h2>

  {/* FILTER BUTTONS */}
  <div className="filter-bar">

    {["ALL", "FRONTEND", "BACKEND", "HARDWARE"].map((type) => (
      <button
        key={type}
        onClick={() => setFilter(type)}
        className={`filter-btn ${filter === type ? "active" : ""}`}
      >
        {type}
      </button>
    ))}

  </div>

  {/* PROJECT GRID */}
  <div className="project-grid">

    {/* Hospital Management System */}
    {(filter === "ALL" || filter === "BACKEND") && (
      <div className="project-card premium">
        <span className="tag backend">Backend</span>
        <h3>🏥 Hospital Management System</h3>
        <p>Java + MySQL patient & doctor management system.</p>

        <a
          href="https://github.com/surja123003/hospital-management-system"
          target="_blank"
          rel="noreferrer"
          className="btn small"
        >
          GitHub
        </a>
      </div>
    )}

    {/* Car Rental System */}
    {(filter === "ALL" || filter === "BACKEND") && (
      <div className="project-card premium">
        <span className="tag backend">Backend</span>
        <h3>🚗 Car Rental System</h3>
        <p>Full-stack booking system using Node.js & MySQL.</p>

        <a
          href="https://github.com/surja123003/car-rental-system"
          target="_blank"
          rel="noreferrer"
          className="btn small"
        >
          GitHub
        </a>
      </div>
    )}

    {/* To-Do App */}
    {(filter === "ALL" || filter === "FRONTEND") && (
      <div className="project-card premium">
        <span className="tag frontend">Frontend</span>
        <h3>📝 To-Do App</h3>
        <p>React + Node.js CRUD task management app.</p>

        <a
          href="https://github.com/surja123003/todo-list-app"
          target="_blank"
          rel="noreferrer"
          className="btn small"
        >
          GitHub
        </a>
      </div>
    )}

    {/* Smart Shoe Charger */}
    {(filter === "ALL" || filter === "HARDWARE") && (
      <div className="project-card premium">
        <span className="tag hardware">Hardware</span>
        <h3>👟 Smart Shoe Charger</h3>
        <p>
          Converts walking motion into electrical energy for mobile charging.
        </p>

        <span className="btn small disabled">
          Hardware Project (No GitHub)
        </span>
      </div>
    )}

  </div>

</section>

      {/* CODING + CONTACT */}
      <div className="two-column">

        <section className="box">
          <h2>Coding Profiles</h2>
          <p>
            💡 LeetCode:{" "}
            <a href="https://leetcode.com/u/S-urjani23/" target="_blank" rel="noreferrer">
              Profile
            </a>
          </p>

          <p>
            🏆 CodeChef:{" "}
            <a href="https://www.codechef.com/users/phenoix_003" target="_blank" rel="noreferrer">
              Profile
            </a>
          </p>
        </section>

        <section id="contact" className="box">
        <h2>Contact</h2>

        <p>📧 Email: surjanisen2003@gmail.com</p>

        <p>
        💼 LinkedIn:{" "}
       <a
       href="https://www.linkedin.com/in/surjani-sen-91766b242"
       target="_blank"
       rel="noreferrer"
       >
        www.linkedin.com/in/surjani-sen-91766b242
       </a>
       </p>

       <p>📞 Phone: 7602501366</p>
</section>

      </div>

      {/* FOOTER */}
      <footer>
        © 2026 Surjani Sen | Built with React 🚀
      </footer>

    </div>
  );
}
