import React, { useRef, useEffect } from "react";
import "./App.css";
import profileImg from "./assets/profile.png";
import jsImagePlaceholder from "./assets/profile.png"; // Fallback image if necessary
import healCareImg from "./assets/healcare.png";
import srishtiImg from "./assets/srishti.png";
import anoraImg from "./assets/anora.jpg";
import busBookingImg from "./assets/bus-booking.jpg";

function App() {
  const projectsContainerRef = useRef(null);
  const projectsTrackRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!projectsContainerRef.current || !projectsTrackRef.current) return;

      const container = projectsContainerRef.current;
      const track = projectsTrackRef.current;

      // Calculate scroll proportion (0 to 1)
      const containerTop = container.offsetTop;

      const visibleWidth = track.parentElement.offsetWidth;
      const maxTrackWalk = Math.max(0, track.scrollWidth - visibleWidth);

      // Multiply the required scroll height by a factor to make it move SLOWER and SMOOTHER
      const SCROLL_SPEED_MULTIPLIER = 2.5;
      const extraScrollHeight = maxTrackWalk * SCROLL_SPEED_MULTIPLIER;

      // Dynamic height binding
      container.style.height = `calc(100vh + ${extraScrollHeight}px)`;

      const totalScrollableDistance =
        extraScrollHeight > 0 ? extraScrollHeight : 1;
      let scrollProportion =
        (window.scrollY - containerTop) / totalScrollableDistance;
      scrollProportion = Math.max(0, Math.min(1, scrollProportion));

      const transformX = scrollProportion * maxTrackWalk;
      track.style.transform = `translateX(-${transformX}px)`;
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const certData = [
    {
      id: 1,
      permissions: "-rw-r--r--",
      owner: "juna",
      year: "2026",
      issuer: "[Kerala Police]",
      title: "Cyber_First_Responder.cert",
      link: "/certificates/kerala-police-cyber-first-responder.jpg",
    },
    {
      id: 2,
      permissions: "-rwxr-xr-x",
      owner: "juna",
      year: "2026",
      issuer: "[NPTEL - IIT Kharagpur]",
      title: "Cloud_Computing_Elite.cert",
      link: "/certificates/nptel-cloud-computing.png",
    },
    {
      id: 3,
      permissions: "-rwxr-xr-x",
      owner: "juna",
      year: "2026",
      issuer: "[Offensio & TheCapitalCode]",
      title: "Cloud_Hacking_Webinar.cert",
      link: "https://www.linkedin.com/posts/juna-elsa-mathew_cloudhacking-cybersecurity-cloudsecurity-activity-7482084519211077632-Jfut?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEu8vOMBbs4pJZQ59RGlGZVmM9CfxzuUSvM",
    },
    {
      id: 4,
      permissions: "-rwxr-xr-x",
      owner: "juna",
      year: "2026",
      issuer: "[RISS Technologies]",
      title: "Cybersecurity_Internship_Completion.cert",
      link: "https://www.linkedin.com/posts/juna-elsa-mathew_cybersecurity-artificialintelligence-ai-activity-7479431057319198720-osQ9?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEu8vOMBbs4pJZQ59RGlGZVmM9CfxzuUSvM",
    },
    {
      id: 5,
      permissions: "-rw-r--r--",
      owner: "juna",
      year: "2026",
      issuer: "[Amal Jyothi College]",
      title: "Directors_Honours_Award_SGPA_9.18.cert",
      link: "https://www.linkedin.com/posts/juna-elsa-mathew_directorshonoursaward-academicexcellence-activity-7474455742255845376-16WC?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEu8vOMBbs4pJZQ59RGlGZVmM9CfxzuUSvM",
    },
    {
      id: 6,
      permissions: "-rw-r--r--",
      owner: "juna",
      year: "2026",
      issuer: "[μLearn AJC]",
      title: "Inside_Modern_AI_Systems.cert",
      link: "https://www.linkedin.com/posts/juna-elsa-mathew_asulearn-artificialintelligence-ai-activity-7473778773323177984-n5co?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEu8vOMBbs4pJZQ59RGlGZVmM9CfxzuUSvM",
    },
    {
      id: 7,
      permissions: "-rw-r--r--",
      owner: "juna",
      year: "2026",
      issuer: "[Amal Jyothi College]",
      title: "Oracle_Cloud_Deployment_Bootcamp.cert",
      link: "https://www.linkedin.com/posts/juna-elsa-mathew_oracle-cloudtechnology-bootcamp-activity-7440070709504204800-ZyML?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEu8vOMBbs4pJZQ59RGlGZVmM9CfxzuUSvM",
    },
    {
      id: 8,
      permissions: "-rw-r--r--",
      owner: "juna",
      year: "2025",
      issuer: "[Amal Jyothi College]",
      title: "Directors_Honours_Award_SGPA_9.61.cert",
      link: "https://www.linkedin.com/posts/juna-elsa-mathew_directorshonours-academicexcellence-studentachievement-activity-7406321863485898752-bTrL?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEu8vOMBbs4pJZQ59RGlGZVmM9CfxzuUSvM",
    },
    {
      id: 9,
      permissions: "-rw-r--r--",
      owner: "juna",
      year: "2025",
      issuer: "[Smart India Hackathon]",
      title: "Smart_India_Hackathon_Participation.cert",
      link: "https://www.linkedin.com/posts/juna-elsa-mathew_smartindiahackathon-innovation-teamwork-activity-7383191507652108288-4zhW?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEu8vOMBbs4pJZQ59RGlGZVmM9CfxzuUSvM",
    },
    {
      id: 10,
      permissions: "-rwxr-xr-x",
      owner: "juna",
      year: "2025",
      issuer: "[Zoople Technologies]",
      title: "React_JS_Internship.cert",
      link: "https://www.linkedin.com/posts/juna-elsa-mathew_reactjs-internship-zoopletechnologies-activity-7360702590549946370-9Lwt?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEu8vOMBbs4pJZQ59RGlGZVmM9CfxzuUSvM",
    },
    {
      id: 11,
      permissions: "-rw-r--r--",
      owner: "juna",
      year: "2025",
      issuer: "[Google Developer Groups]",
      title: "GDG_Solution_Challenge_Participation.cert",
      link: "https://www.linkedin.com/posts/juna-elsa-mathew_googledevelopers-gdg-solutionchallenge-activity-7358166583594160130-XUOd?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEu8vOMBbs4pJZQ59RGlGZVmM9CfxzuUSvM",
    },
    {
      id: 12,
      permissions: "-rw-r--r--",
      owner: "juna",
      year: "2025",
      issuer: "[Google Cloud]",
      title: "Google_Cloud_Computing_Foundations.cert",
      link: "https://www.linkedin.com/posts/juna-elsa-mathew_google-cloud-computing-foundations-certificate-activity-7335317155271385089-xV9P?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEu8vOMBbs4pJZQ59RGlGZVmM9CfxzuUSvM",
    },
    {
      id: 13,
      permissions: "-rw-r--r--",
      owner: "juna",
      year: "2025",
      issuer: "[K-DISC]",
      title: "YIP_VOS_Training.cert",
      link: "https://www.linkedin.com/posts/juna-elsa-mathew_kdisc-younginnovatorsprogram-continuouslearning-activity-7283840078118825985-CCxd?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEu8vOMBbs4pJZQ59RGlGZVmM9CfxzuUSvM",
    },
    {
      id: 14,
      permissions: "-rw-r--r--",
      owner: "juna",
      year: "2024",
      issuer: "[Smart India Hackathon]",
      title: "Smart_India_Hackathon_2024.cert",
      link: "https://www.linkedin.com/posts/juna-elsa-mathew_smartindiahackathon-activity-7253073596091138048-Qi3x?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEu8vOMBbs4pJZQ59RGlGZVmM9CfxzuUSvM",
    },
  ];

  return (
    <div className="portfolio-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="brand brand-name">JUNA ELSA MATHEW</div>
        <ul className="nav-links">
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#skills">Skills</a>
          </li>
          <li>
            <a href="#projects">Projects</a>
          </li>
          <li>
            <a href="#experience">Experience</a>
          </li>
          <li>
            <a href="#certifications">Certifications</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
        <button className="btn-outline" onClick={() => window.open('/resume_after_finetuning_version_1.pdf', '_blank')}>View Resume</button>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="status-pill">
            <span className="status-dot"></span>
            AVAILABLE FOR WORK
          </div>

          <h1 className="hero-title">
            Hello, I'm <br />
            <span className="hero-name">Juna.</span>
            <span className="cursor-blink">|</span>
          </h1>

          <h2 className="hero-role">
            <span className="cyan-text">Software Developer</span>{" "}
            <span style={{ color: "#a1a1a6" }}>•</span>{" "}
            <span className="cyan-text">Integrated MCA Student</span>
          </h2>

          <p className="hero-description">
            Turning ideas into functional, engaging web applications.
          </p>

          <button className="btn-gradient brand-font" onClick={() => window.location.href = '#contact'}>GET IN TOUCH</button>
        </div>

        <div className="hero-image-wrapper">
          <div className="ring-container">
            <div className="ring ring-outer"></div>
            <div className="ring ring-inner"></div>
            <div className="ring-dot-wrapper">
              <div className="ring-dot"></div>
            </div>
          </div>
          <img
            src={profileImg}
            alt="Juna Elsa Mathew"
            className="profile-img"
          />
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="about-section">
        <h2 className="section-title">
          ABOUT <span className="cyan-text">ME.</span>
        </h2>

        <div className="terminal">
          <div className="terminal-header">
            <div className="terminal-controls">
              <span className="control close"></span>
              <span className="control minimize"></span>
              <span className="control maximize"></span>
            </div>
            <div className="terminal-title">juna@portfolio: ~/about</div>
          </div>
          <div className="terminal-body">
            <div className="cmd-line">
              <span className="prompt">$</span>{" "}
              <span className="cmd">whoami</span>
            </div>
            <div className="output">
              <p className="bold-text">Juna Elsa Mathew</p>
              <p className="sub-text">
                Full-Stack Developer <span className="dot">•</span> Integrated
                MCA Student
              </p>
              <br />
              <p>
                I build digital experiences that combine thoughtful UI/UX,
                <br />
                full-stack engineering, AI, and creative technology.
              </p>
            </div>

            <div className="cmd-line">
              <span className="prompt">$</span>{" "}
              <span className="cmd">node education.js</span>
            </div>
            <div className="output json-block">
              <span className="brace">{"{"}</span>
              <div className="json-content">
                <div>
                  <span className="key">degree</span>:{" "}
                  <span className="value">"Integrated MCA"</span>,
                </div>
                <div>
                  <span className="key">status</span>:{" "}
                  <span className="value">"In Progress"</span>,
                </div>
                <div>
                  <span className="key">focus</span>:{" "}
                  <span className="brace">[</span>
                </div>
                <div className="json-array">
                  <div>
                    <span className="value">
                      "Algorithms & Problem Solving"
                    </span>
                    ,
                  </div>
                  <div>
                    <span className="value">"Full-Stack Development"</span>,
                  </div>
                  <div>
                    <span className="value">"AI & Emerging Technologies"</span>
                  </div>
                </div>
                <span className="brace">]</span>
              </div>
              <span className="brace">{"}"}</span>
            </div>

            <div className="cmd-line">
              <span className="prompt">$</span>{" "}
              <span className="cmd">cat current_focus.txt</span>
            </div>
            <div className="output">
              <p className="sub-text">Exploring the intersection of</p>
              <p className="bold-text">
                Software Engineering × AI × Creative Technology
              </p>
            </div>

            <div className="cmd-line">
              <span className="prompt">$</span>{" "}
              <span className="cmd">ping availability</span>
            </div>
            <div className="output">
              <p className="sub-text">
                Remote opportunities: <span className="online">ONLINE</span>
              </p>
            </div>

            <div className="cmd-line">
              <span className="prompt">$</span>{" "}
              <span className="cmd">ls ./socials</span>
            </div>
            <div className="output">
              <p className="social-links">
                <a href="https://github.com/junaelsamathew" target="_blank" rel="noopener noreferrer" className="social-link" style={{ textDecoration: 'none', color: 'inherit' }}>github.exe</a>{" "}
                <a href="https://www.linkedin.com/in/juna-elsa-mathew" target="_blank" rel="noopener noreferrer" className="social-link" style={{ textDecoration: 'none', color: 'inherit' }}>linkedin.exe</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* My Skills Section */}
      <section id="skills" className="skills-section">
        <div className="skills-sticky-layout">
          <div className="skills-left">
            <h2 className="skills-title">
              MY
              <br />
              <span className="cyan-text">SKILLS</span>
            </h2>
            <p className="skills-subtitle">
              Tools and technologies I use to build digital experiences
            </p>
          </div>

          <div className="skills-right">
            <div className="skill-card">
              <h3 className="skill-category">FRONTEND</h3>
              <p className="skill-desc">
                Building responsive and user-friendly web experiences.
              </p>
              <div className="skill-tags">
                <span className="skill-tag">HTML5 & CSS3</span>
                <span className="skill-tag">JavaScript</span>
                <span className="skill-tag">Responsive Web Design</span>
                <span className="skill-tag">React.js — Basic</span>
                <span className="skill-tag">UI Design</span>
              </div>
            </div>

            <div className="skill-card">
              <h3 className="skill-category">BACKEND & DATABASE</h3>
              <p className="skill-desc">
                Developing application logic and managing data.
              </p>
              <div className="skill-tags">
                <span className="skill-tag">PHP</span>
                <span className="skill-tag">MySQL</span>
                <span className="skill-tag">SQL</span>
                <span className="skill-tag">XAMPP</span>
              </div>
            </div>

            <div className="skill-card">
              <h3 className="skill-category">PROGRAMMING</h3>
              <p className="skill-desc">
                Strengthening problem-solving through programming.
              </p>
              <div className="skill-tags">
                <span className="skill-tag">Java</span>
                <span className="skill-tag">Python</span>
                <span className="skill-tag">C</span>
                <span className="skill-tag">Data Structures & Algorithms</span>
                <span className="skill-tag">Object-Oriented Programming</span>
              </div>
            </div>

            <div className="skill-card">
              <h3 className="skill-category">CYBERSECURITY</h3>
              <p className="skill-desc">
                Exploring security concepts through practical learning.
              </p>
              <div className="skill-tags">
                <span className="skill-tag">Cybersecurity Fundamentals</span>
                <span className="skill-tag">Network Fundamentals</span>
                <span className="skill-tag">Nmap</span>
                <span className="skill-tag">Wireshark</span>
                <span className="skill-tag">Metasploit — Basic</span>
                <span className="skill-tag">Ethical Hacking — Basic</span>
              </div>
            </div>

            <div className="skill-card">
              <h3 className="skill-category">TOOLS & TECHNOLOGIES</h3>
              <p className="skill-desc">
                Working with development and collaboration tools.
              </p>
              <div className="skill-tags">
                <span className="skill-tag">Git & GitHub</span>
                <span className="skill-tag">VS Code</span>
                <span className="skill-tag">LaTeX</span>
                <span className="skill-tag">ServiceNow — Fundamentals</span>
              </div>
            </div>

            <div className="skill-card">
              <h3 className="skill-category">SOFT SKILLS</h3>
              <p className="skill-desc">
                The qualities I bring to learning and project development.
              </p>
              <div className="skill-tags">
                <span className="skill-tag">Problem Solving</span>
                <span className="skill-tag">Self-Learning</span>
                <span className="skill-tag">Adaptability</span>
                <span className="skill-tag">Attention to Detail</span>
                <span className="skill-tag">Teamwork</span>
                <span className="skill-tag">Persistence</span>
                <span className="skill-tag">Troubleshooting</span>
                <span className="skill-tag">Time Management</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      {/* Projects Section - Sticky Horizontal Scroll */}
      <section
        id="projects"
        className="projects-horizontal-section"
        ref={projectsContainerRef}
      >
        <div className="projects-sticky-container">
          <div className="projects-track" ref={projectsTrackRef}>
            <div className="projects-intro">
              <h2 className="skills-title">
                MY <span className="purple-text">PROJECTS</span>
              </h2>
              <p className="skills-subtitle">
                Handpicked applications demonstrating problem-solving, UI/UX
                design, and full-stack capabilities.
              </p>
            </div>

            {/* Card 1 */}
            <div className="project-card cyan-glow">
              <div className="project-image-compartment">
                <img
                  src={healCareImg}
                  alt="HealCare UI"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div className="project-content">
                <h3 className="project-name">HealCare</h3>
                <h4 className="project-type">HOSPITAL MANAGEMENT SYSTEM</h4>
                <p className="project-summary">
                  HealCare is a Hospital Management System used to manage
                  patient records, doctor details, and appointments digitally.
                </p>
                <div className="tech-pills">
                  <span>HTML, CSS, JavaScript</span>
                  <span>PHP</span>
                  <span>MySQL</span>
                  <span>XAMPP</span>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="project-card purple-glow">
              <div className="project-image-compartment">
                <img
                  src={srishtiImg}
                  alt="Srishti Exhibition Project"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div className="project-content">
                <h3 className="project-name">Personalised Home Portal</h3>
                <h4 className="project-type">
                  SRISHTI 2026 EXHIBITION PROJECT
                </h4>
                <p className="project-summary">
                  Led the feature expansion of Contructa alongside a 4 member
                  team.{" "}
                </p>
                <div className="tech-pills">
                  <span>PHP & MySQL</span>
                  <span>Three.js</span>
                  <span>Razorpay</span>
                  <span>AJAX</span>
                  <span>HTML/CSS/JS</span>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="project-card cyan-glow">
              <div className="project-image-compartment">
                <img
                  src={anoraImg}
                  alt="Anora Dance Academy Management System"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div className="project-content">
                <h3 className="project-name">Anora</h3>
                <h4 className="project-type">
                  DANCE ACADEMY MANAGEMENT SYSTEM
                </h4>
                <p className="project-summary">
                  Anora is a Dance Academy internal management system to manage
                  students, instructors, batches, attendance, memberships, and
                  payments.
                </p>
                <div className="tech-pills">
                  <span>React</span>
                  <span>PHP</span>
                  <span>MySQL</span>
                </div>
              </div>
            </div>

            {/* Card 4 */}
            <div className="project-card purple-glow">
              <div className="project-image-compartment">
                <img
                  src={busBookingImg}
                  alt="Bus Ticket Booking System"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div className="project-content">
                <h3 className="project-name">Bus Ticket Booking System</h3>
                <h4 className="project-type">
                  INTERSTATE BUS COUNTER SYSTEM
                </h4>
                <p className="project-summary">
                  A lightweight desktop application automating interstate bus
                  counter operations, replacing manual ledgers with a visual
                  reservation dashboard.
                </p>
                <div className="tech-pills">
                  <span>Java SE</span>
                  <span>Java AWT</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience / Journey Section */}
      <section id="experience" className="journey-section">
        <h2 className="section-title">
          MY <span className="purple-text">JOURNEY.</span>
        </h2>

        <div className="timeline-container">
          <div className="timeline-line"></div>

          <div className="timeline-item left">
            <div className="timeline-dot cyan-dot"></div>
            <div className="glass-card">
              <div className="timeline-date cyan-text">
                2023 &ndash; PRESENT
              </div>
              <h3 className="timeline-role">Integrated MCA</h3>
              <div className="timeline-org">
                Amal Jyothi College of Engineering
              </div>
              <p className="timeline-desc">
                Building foundations in software development, databases, data
                structures, web technologies, and modern computing.
              </p>
            </div>
          </div>

          <div className="timeline-item right">
            <div className="timeline-dot purple-dot"></div>
            <div className="glass-card">
              <div className="timeline-date purple-text">2025</div>
              <h3 className="timeline-role">React JS Intern</h3>
              <div className="timeline-org">Zoople Technologies</div>
              <p className="timeline-desc">
                Hands-on experience in frontend development and responsive user
                interface implementation using React.js.
              </p>
            </div>
          </div>

          <div className="timeline-item left">
            <div className="timeline-dot cyan-dot"></div>
            <div className="glass-card">
              <div className="timeline-date cyan-text">2026</div>
              <h3 className="timeline-role">Cybersecurity Intern</h3>
              <div className="timeline-org">RISS Technologies</div>
              <p className="timeline-desc">
                Practical exposure to cybersecurity concepts, security
                practices, and real-world security challenges.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Certifications Section */}
      <section id="certifications" className="certifications-section">
        <h2 className="section-title">
          MY <span className="cyan-text">CERTIFICATIONS.</span>
        </h2>
        <p className="section-subtitle">
          A secure showcase of my professional certifications and academic
          awards.
        </p>

        <div
          className="terminal cert-terminal"
          style={{ maxWidth: "1400px", width: "95%" }}
        >
          <div className="terminal-header">
            <div className="terminal-controls">
              <span className="control close"></span>
              <span className="control minimize"></span>
              <span className="control maximize"></span>
            </div>
            <div className="terminal-title">juna@portfolio: ~/certificates</div>
          </div>
          <div className="terminal-body">
            <div className="cmd-line">
              <span className="prompt">{">"}</span>{" "}
              <span className="cmd">ls -lah | grep ".cert"</span>
            </div>

            <div className="cert-table-container">
              <table className="cert-table">
                <thead>
                  <tr>
                    <th>PERMISSIONS</th>
                    <th>USER</th>
                    <th>YEAR</th>
                    <th>ISSUER</th>
                    <th>CERTIFICATE</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {certData.map((cert) => (
                    <tr key={cert.id} className="cert-row">
                      <td>{cert.permissions}</td>
                      <td className="purple-text">{cert.owner}</td>
                      <td className="green-text">{cert.year}</td>
                      <td className="grey-text">{cert.issuer}</td>
                      <td className="cyan-text">{cert.title}</td>
                      <td className="cert-action">
                        <a
                          href={cert.link}
                          className="cert-link-icon"
                          target="_blank"
                          rel="noreferrer"
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="white"
                          >
                            <path d="M10 6V8H5V19H16V14H18V20C18 20.5523 17.5523 21 17 21H4C3.44772 21 3 20.5523 3 20V7C3 6.44772 3.44772 6 4 6H10ZM21 3V11H19L18.9999 6.413L11.2071 14.2071L9.79289 12.7929L17.5849 5H13V3H21Z" />
                          </svg>
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="cmd-line">
              <span className="prompt">{">"}</span>{" "}
              <span className="blink-cursor">_</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="contact-container glass-card">
          <div className="contact-left">
            <h2 className="contact-title">
              LET'S <span className="cyan-text">CONNECT.</span>
            </h2>
            <p className="contact-desc">
              Ready for new opportunities, projects, and tech collaborations.
              Access the communication nodes below to initiate contact.
            </p>

            <div className="contact-nodes">
              <div className="contact-node">
                <span className="node-label cyan-text">EMAIL_</span>
                <span className="node-value">junaelsamathew@gmail.com</span>
              </div>
              <div className="contact-node">
                <span className="node-label cyan-text">PING_</span>
                <span className="node-value">+91 9539045609</span>
              </div>
            </div>
          </div>

          <div className="contact-right">
            <a href="https://github.com/junaelsamathew" target="_blank" rel="noopener noreferrer" className="social-btn github-btn">
              <span className="icon">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2400/svg"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.477 2 12C2 16.42 4.866 20.17 8.841 21.492C9.341 21.584 9.524 21.276 9.524 21.011C9.524 20.77 9.515 20.147 9.511 19.308C6.729 19.912 6.143 17.962 6.143 17.962C5.688 16.808 5.034 16.5 5.034 16.5C4.128 15.882 5.103 15.894 5.103 15.894C6.105 15.965 6.632 16.924 6.632 16.924C7.525 18.455 8.974 18.013 9.544 17.756C9.635 17.11 9.893 16.669 10.178 16.418C7.958 16.166 5.626 15.308 5.626 11.478C5.626 10.385 6.015 9.49 6.657 8.788C6.554 8.536 6.213 7.518 6.755 6.155C6.755 6.155 7.595 5.886 9.503 7.177C10.301 6.955 11.154 6.844 12 6.84C12.845 6.844 13.698 6.955 14.498 7.177C16.405 5.886 17.243 6.155 17.243 6.155C17.787 7.518 17.447 8.536 17.345 8.788C17.988 9.49 18.376 10.385 18.376 11.478C18.376 15.319 16.041 16.162 13.811 16.406C14.167 16.713 14.486 17.319 14.486 18.257C14.486 19.601 14.474 20.686 14.474 21.011C14.474 21.28 14.655 21.6 15.166 21.492C19.138 20.166 22 16.418 22 12C22 6.477 17.522 2 12 2Z"
                    fill="white"
                  />
                </svg>
              </span>
              GITHUB_NODE
            </a>
            <a href="https://www.linkedin.com/in/juna-elsa-mathew" target="_blank" rel="noopener noreferrer" className="social-btn linkedin-btn">
              <span className="icon">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2400/svg"
                >
                  <path
                    d="M19 0H5C2.239 0 0 2.239 0 5V19C0 21.761 2.239 24 5 24H19C21.761 24 24 21.761 24 19V5C24 2.239 21.761 0 19 0ZM7.12 20.452H3.558V9H7.12V20.452ZM5.339 7.433C4.197 7.433 3.273 6.509 3.273 5.367C3.273 4.225 4.197 3.301 5.339 3.301C6.481 3.301 7.405 4.225 7.405 5.367C7.405 6.509 6.482 7.433 5.339 7.433ZM20.452 20.452H16.89V14.881C16.89 13.553 16.865 11.848 15.044 11.848C13.197 11.848 12.913 13.289 12.913 14.786V20.452H9.351V9H12.771V10.565H12.82C13.296 9.664 14.457 8.716 16.185 8.716C19.785 8.716 20.452 11.084 20.452 14.167V20.452Z"
                    fill="white"
                  />
                </svg>
              </span>
              LINKEDIN_NODE
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
