export default function Home() {
  return (
    <main>

      <nav className="navbar">
        <a href="/">Home</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>

      {/* ===== HERO ===== */}
      <section id="home" className="hero">
        <div className="hero-text">
          <h1>Vignesh Pothu</h1>
          <p>
            Turning complex problems into reliable, data-backed software solutions.
          </p>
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
          <p>
            Emotion and sarcasm detection using machine learning and NLP techniques.
          </p>
          <div className="project-links">
            <a
              href="https://github.com/vigneshPothu23/mental-health-monitoring-social-media"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>

        <div className="project-card">
          <h3>Cyclistic Bike-Share Analysis</h3>
          <p>
            Data analysis using SQL and Excel to study user behavior and trends.
          </p>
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
          <p>
            Java desktop application for managing books, users, and transactions.
          </p>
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

  <div className="contact-icons">

    {/* Email */}
    <a href="mailto:vignesh.pothu0923@gmail.com" className="icon-item">
      <svg xmlns="http://www.w3.org/2000/svg" 
           fill="none" 
           viewBox="0 0 24 24" 
           strokeWidth="1.6" 
           stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round"
              d="M21.75 7.5v9a2.25 2.25 0 01-2.25 2.25H4.5A2.25 2.25 0 012.25 16.5v-9m19.5 0L12 13.5 2.25 7.5m19.5 0A2.25 2.25 0 0019.5 5.25H4.5A2.25 2.25 0 002.25 7.5" />
      </svg>
    </a>

    {/* LinkedIn */}
    <a href="https://www.linkedin.com/in/vigneshp23/"
       target="_blank"
       rel="noopener noreferrer"
       className="icon-item">
      <svg xmlns="http://www.w3.org/2000/svg"
           fill="none"
           viewBox="0 0 24 24"
           strokeWidth="1.6"
           stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round"
              d="M16 8a6 6 0 016 6v6h-4v-6a2 2 0 00-4 0v6h-4v-12h4v2" />
        <rect width="4" height="12" x="2" y="8" rx="1" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    </a>

    {/* GitHub */}
    <a href="https://github.com/vigneshPothu23/"
       target="_blank"
       rel="noopener noreferrer"
       className="icon-item">
      <svg xmlns="http://www.w3.org/2000/svg"
           fill="none"
           viewBox="0 0 24 24"
           strokeWidth="1.6"
           stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round"
              d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.71.5.1.68-.22.68-.49 0-.24-.01-1.04-.02-1.89-2.78.62-3.37-1.37-3.37-1.37-.46-1.18-1.12-1.5-1.12-1.5-.91-.64.07-.63.07-.63 1 .07 1.52 1.06 1.52 1.06.89 1.57 2.33 1.12 2.9.86.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.13-4.56-5.05 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.05a9.3 9.3 0 015 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.64 1.03 2.76 0 3.93-2.34 4.78-4.57 5.04.36.31.67.92.67 1.86 0 1.34-.01 2.42-.01 2.75 0 .27.18.6.69.49A10.27 10.27 0 0022 12.26C22 6.58 17.52 2 12 2z" />
      </svg>
    </a>

    {/* Phone */}
    <a href="tel:+916303110511" className="icon-item">
      <svg xmlns="http://www.w3.org/2000/svg"
           fill="none"
           viewBox="0 0 24 24"
           strokeWidth="1.6"
           stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round"
              d="M2.25 4.5c0-1.24 1.01-2.25 2.25-2.25h2.1c.9 0 1.69.6 1.94 1.47l.84 2.93a2.25 2.25 0 01-.55 2.2l-1.27 1.27a16.06 16.06 0 006.36 6.36l1.27-1.27a2.25 2.25 0 012.2-.55l2.93.84c.87.25 1.47 1.04 1.47 1.94v2.1c0 1.24-1.01 2.25-2.25 2.25h-.75C9.41 22.5 1.5 14.59 1.5 4.5v-.75z" />
      </svg>
    </a>

  </div>
</section>


    </main>
  );
}
