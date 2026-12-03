
import './App.css';

function App() {
  return (
    <div>
      {/* Navigation */}
      <nav className="navbar">
        <h2>Indira Devi<span></span></h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#certifications">Certifications</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Home Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <p className="intro">HELLO, I'M</p>
          <h1>Indira Devi V</h1>
          <h2>Computer Science Engineering Student</h2>

          <p>
            Passionate about Java, Web Development and
            Artificial Intelligence. I enjoy building
            creative solutions through technology.
          </p>

          <a href="#projects" className="btn">
            Explore My Work
          </a>

          <a href="/resume.pdf" download className="btn secondary">
            Download Resume ↓
          </a>
        </div>

        <div className="hero-image">
          <div className="profile-circle">
            <img src="/profile.jpg" alt="Indira Devi" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <h2>About Me</h2>

        <p>
          I am pursuing a Bachelor of Engineering in Computer
          Science and Engineering at KPR Institute of
          Engineering and Technology, Coimbatore.
          I am interested in software development,
          full-stack development and machine learning.
        </p>

      </section>

      {/* Education Section */}
      <section id="education" className="section">
        <h2>My Education</h2>

        <div className="education-container">

          <div className="education-card">
            <h3>Bachelor of Engineering</h3>
            <h4>Computer Science and Engineering</h4>
            <p>KPR Institute of Engineering and Technology, Coimbatore</p>
            <p>2024 – 2028</p>
            <span>CGPA: 8.85</span>
          </div>

          <div className="education-card">
            <h3>Higher Secondary Education</h3>
            <h4>AVMHSS</h4>
            <p>2024</p>
            <span>Percentage: 94.4%</span>
          </div>

          <div className="education-card">
            <h3>Secondary Education</h3>
            <h4>AVMHSS</h4>
            <p>2022</p>
            <span>Percentage: 93%</span>
          </div>

        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section">
        <h2>My Skills</h2>

        <div className="skills-list">
          {[
            'Java', 'Python', 'C', 'JavaScript',
            'HTML5', 'CSS3', 'React.js',
            'Power BI', 'GitHub',
            'Machine Learning', 'CNN'
          ].map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section">
        <h2>My Projects</h2>

        <p className="section-description">
          Here are some of the projects I have developed
          using different technologies.
        </p>

        <div className="project-container">

          <div className="project-card">
            <h3>AI Project Intelligence & Risk Advisor</h3>
            <p>
              An AI-powered project management platform
              that analyzes project documents, identifies
              potential risks, tracks blockers and evaluates
              overall project health.
            </p>
            <span>Python | Streamlit | RAG | ChromaDB | Groq</span>
          </div>

          <div className="project-card">
            <h3>MyPocket – Personal Management App</h3>
            <p>
              An Android application designed to manage
              daily activities through five modules:
              Home, To-Do, Measurements, Important Dates
              and Profile.
            </p>
            <span>Java | XML | Android Studio</span>
          </div>

          <div className="project-card">
            <h3>Scene Image Classification Using CNN</h3>
            <p>
              A deep learning project that classifies
              scene images into six categories using
              image preprocessing, normalization and
              data augmentation.
            </p>
            <span>Python | TensorFlow | Keras | CNN</span>
          </div>

          <div className="project-card">
            <h3>Indian Crime Data Dashboard</h3>
            <p>
              An interactive dashboard for analyzing
              crime trends across Indian states and years
              using charts, maps and filters.
            </p>
            <span>Power BI | Data Visualization</span>
          </div>

          <div className="project-card">
            <h3>Quiz Application</h3>
            <p>
              A web-based quiz application featuring
              multiple-choice questions, API integration,
              score calculation and result display.
            </p>
            <span>React.js | HTML | CSS | Trivia API</span>
          </div>

        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="section">
        <h2>Internship Experience</h2>

        <div className="project-container">
          <div className="project-card">
            <h3>Full Stack Developer Intern</h3>
            <h4>Adventure Technology Solutions Pvt. Ltd.</h4>
            <p>December 2025 – January 2026</p>

            <p>
              Worked with HTML, CSS, JavaScript and React.js
              to develop responsive web interfaces.
              Gained practical exposure to MongoDB and
              web application development.
            </p>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="section">
        <h2>Certifications & Achievements</h2>

        <p className="section-description">
          Professional certifications and technical achievements.
        </p>

        <div className="certificate-container">

          <div className="certificate-card">
            <img
              src="/certificates/rhcsa.png"
              alt="RHCSA Certificate"
            />
            <h3>RHCSA</h3>
            <p>Red Hat Certified System Administrator</p>
            <span>100% Score</span>
          </div>

          <div className="certificate-card">
            <img
              src="/certificates/cybersecurity.png"
              alt="NPTEL Cyber Security Certificate"
            />
            <h3>Cyber Security and Privacy</h3>
            <p>NPTEL – IIT Madras</p>
            <span>Silver + Elite | 77%</span>
          </div>

          <div className="certificate-card">
            <img
              src="/certificates/neural-networks.png"
              alt="Neural Networks Certificate"
            />
            <h3>Neural Networks for CV & NLP</h3>
            <p>NPTEL</p>
            <span>Gold + Elite | 93%</span>
          </div>

        </div>
      </section>

     
{/* CONTACT SECTION */}
<section id="contact" className="contact">
  <div className="contact-content">
    <p className="contact-label">GET IN TOUCH</p>

    <h2>Let's Connect!</h2>

    <p className="contact-description">
      Thank you for visiting my portfolio. I'm always excited
      to connect, share ideas and explore new opportunities.
      Feel free to reach out!
    </p>

    <div className="contact-links">
      <a href="mailto:indiradevi0567@gmail.com">
        <span>✉</span> Email Me
      </a>

      <a
        href="https://github.com/IndiradeviV"
        target="_blank"
        rel="noreferrer"
      >
        GitHub
      </a>

      <a
        href="https://www.linkedin.com/in/indira-devi-v-467975327"
        target="_blank"
        rel="noreferrer"
      >
        LinkedIn
      </a>
    </div>
  </div>
</section>



      {/* Footer */}
      <footer>
        <p>© 2026 Indira Devi V. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
