export default function Home() {
  return (
    <main>
<nav className="navbar">
  <a href="/">Home</a>
  <a href="/projects">Projects</a>
  <a href="/contact">Contact</a>
</nav>


      {/* ===== HERO / IDENTITY ===== */}
  <section id="home" className="hero">
  <div className="hero-text">
    <h1>Vignesh Pothu</h1>
    <p>Turning complex problems into reliable, data-backed software solutions.</p>
  </div>
 
  <div className="hero-image">
    <img src="/profile.jpg" alt="Vignesh Pothu" />
  </div>
</section>


      {/* ===== PROJECTS ===== */}
      <section id="projects">
        <h2>Projects</h2>

        <div className="project-card">
          <h3>Mental Health Monitoring (NLP)</h3>
          <p>Emotion and sarcasm detection using machine learning and NLP techniques.</p>
          <div className="project-links">
            <a
              href="https://github.com/vigneshPothu23/mental-health-monitoring-social-media"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://NLP-LIVE-URL"
              target="_blank"
              rel="noopener noreferrer"
            >
              Live
            </a>
          </div>
        </div>

        <div className="project-card">
          <h3>Cyclistic Bike-Share Analysis</h3>
          <p>Data analysis using SQL and Excel to study user behavior and trends.</p>
          <div className="project-links">
            <a
              href="https://github.com/vigneshPothu23/Cyclistic-BikeShare-2024-Data-Analysis"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>

        <div className="project-card">
          <h3>Library Management System</h3>
          <p>Java desktop application for managing books, users, and transactions.</p>
          <div className="project-links">
            <a
              href="https://github.com/vigneshPothu23/Library_Management_project"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* ===== CONTACT ===== */}
      <section id="contact">
        <h2>Contact</h2>

        <div className="contact-links">
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=vignesh.pothu0923@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Email
          </a>

          <a
            href="https://www.linkedin.com/in/vigneshp23/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/vigneshPothu23/"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>
      </section>

    </main>
  );
}
