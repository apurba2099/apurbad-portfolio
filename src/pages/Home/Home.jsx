import { useNavigate } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react";
import { usePageTitle } from "../../hooks/usePageTitle";
import { ScrollReveal } from "../../components/Motion/MotionPrimitives";
import {
  EASE_OUT_EXPO,
  VIEWPORT_ONCE,
  HOVER_LIFT,
  TAP_PRESS,
  staggerContainerVariants,
  staggerItemVariants,
} from "../../components/Motion/motionVariants";
import {
  formatCompanyTotalDuration,
  formatPositionTimeline,
} from "../../utils/experienceDuration";
import profileImage from "../../assets/images/profile.jpg";
import coverPhoto from "../../assets/images/cover-photo.png";
import project_10 from "../../assets/images/project-10.png";
import project_11 from "../../assets/images/project-11.png";
import project_3 from "../../assets/images/project-3.png";
import project_1 from "../../assets/images/project-1.png";
import Exp_1 from "../../assets/images/exp_1_dts.png";
import Exp_2 from "../../assets/images/exp_2_cloud_cad.png";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaPython,
  FaDatabase,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiDocker,
} from "react-icons/si";
import "./Home.css";

// ─── GHL LOGO COMPONENT ─────────────────────────────────────────────────────
const GHLIcon = () => (
  <img
    src="https://i.ibb.co/PvWhbdKN/ghl.jpg"
    alt="GHL"
    width="24"
    height="24"
    style={{ borderRadius: "4px", objectFit: "contain", display: "block" }}
  />
);

// ─── TECH STACK DATA ────────────────────────────────────────────────────────
const techStack = [
  { name: "Python", icon: <FaPython color="#3776AB" /> },
  { name: "JavaScript", icon: <FaJs color="#F7DF1E" /> },
  { name: "React.js", icon: <FaReact color="#61DAFB" /> },
  { name: "Node.js", icon: <FaNodeJs color="#3C873A" /> },
  { name: "Express.js", icon: <SiExpress color="#888" /> },
  { name: "MongoDB", icon: <SiMongodb color="#4DB33D" /> },
  { name: "Docker CLI", icon: <SiDocker color="#2496ED" /> },
  { name: "GHL Automation", icon: <GHLIcon /> },
  { name: "GHL Pipeline", icon: <GHLIcon /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss color="#38BDF8" /> },
  { name: "HTML5", icon: <FaHtml5 color="#E34F26" /> },
  { name: "CSS3", icon: <FaCss3Alt color="#1572B6" /> },
  { name: "SQL", icon: <FaDatabase color="#336791" /> },
  { name: "Git", icon: <FaGitAlt color="#F05033" /> },
  { name: "GitHub", icon: <FaGithub /> },
];

// ─── EXPERIENCE DATA (LinkedIn-inspired grouped timeline) ───────────────────
const experiences = [
  {
    id: "cloud-cad-ai",
    company: "Cloud CAD AI",
    logo: Exp_2,
    location: "Pune/Pimpri-Chinchwad Area · Remote",
    positions: [
      {
        id: "cloud-cad-apprenticeship",
        title: "Junior Software Engineer",
        employmentType: "Apprenticeship",
        startDate: "2026-09-01",
        endDate: null,
        responsibilities: [
          "Developing real-world software solutions focused on CAD automation, workflow management, and modern web architectures.",
          "Building responsive frontend interfaces and Supabase-backed data workflows.",
        ],
        skills: ["React.js", "Supabase", "CAD Automation", "Software Construction"],
      },
      {
        id: "cloud-cad-internship",
        title: "Junior Software Engineer",
        employmentType: "Internship",
        startDate: "2026-06-01",
        endDate: "2026-08-31",
        responsibilities: [
          "Worked on real-world software projects involving CAD automation, workflow systems, and WordPress development.",
        ],
        skills: ["Web Design", "WordPress", "Supabase", "Workflow Systems"],
      },
    ],
  },
  {
    id: "dynamicpro-tech",
    company: "DynamicPro Technology Solutions",
    logo: Exp_1,
    location: "Remote",
    positions: [
      {
        id: "dts-fulltime",
        title: "Junior Software Engineer",
        employmentType: "Full-time",
        startDate: "2026-06-01",
        endDate: null,
        location: "Kolkata",
        responsibilities: [
          "Built sales funnels and high-converting landing pages for lead generation.",
          "Developed intelligent automation workflows using GoHighLevel (GHL) and AI integrations.",
        ],
        skills: ["React.js", "GoHighLevel (GHL)", "Automation", "AI Integrations"],
      },
      {
        id: "dts-internship",
        title: "Junior Software Engineer",
        employmentType: "Internship",
        startDate: "2026-04-01",
        endDate: "2026-06-30",
        location: "Kolkata, West Bengal, India",
        responsibilities: [
          "Managed real-world client projects involving CRM systems, business workflows, and digital solutions.",
        ],
        skills: ["HTML5", "Web Design", "CRM Systems"],
      },
    ],
  },
];

// ─── FEATURED PROJECTS ──────────────────────────────────────────────────────
const featuredProjects = [
  {
    id: 1,
    title: "BhaiLog Chat App",
    category: "Full Stack App",
    description:
      "A real-time chat application where users can connect, send messages, and share media with instant synchronization.",
    backgroundImage: project_10,
    liveLink: "https://bhai-log.vercel.app/",
  },
  {
    id: 12,
    title: "Doctor Appointment System",
    category: "Healthcare Platform",
    description:
      "Role-based healthcare appointment booking and patient schedule management system.",
    backgroundImage: project_11,
    liveLink: "https://doctor-appointment-apd.vercel.app/",
  },
  {
    id: 3,
    title: "MUTE MARKETING",
    category: "Agency Website",
    description:
      "A high-converting digital marketing agency showcase with client work and lead flows.",
    backgroundImage: project_3,
    liveLink: "https://mutemarketing.com/",
  },
  {
    id: 2,
    title: "Pizzape",
    category: "Web Application",
    description:
      "Interactive food ordering application with customizable cart, real-time checkout, and responsive design.",
    backgroundImage: project_1,
    liveLink: "https://pizzape.vercel.app/",
  },
];

// ─── CONNECT LINKS ──────────────────────────────────────────────────────────
const connectLinks = [
  {
    name: "Resume",
    url: "/ApurbaDutta_Resume.pdf",
    download: "ApurbaDutta_Resume.pdf",
    isPrimary: true,
  },
  {
    name: "Github",
    url: "https://github.com/apurba2099",
  },
  {
    name: "Twitter",
    url: "https://x.com/apurbadutta2003",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/apurba-dutta-079230240/",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/apurba2099/",
  },
  {
    name: "Email",
    url: "mailto:contact@apurbo-dutta.me",
  },
];

export default function Home() {
  const navigate = useNavigate();
  usePageTitle(null);

  return (
    <div className="home-container">
      {/* ── HERO HEADER ── */}
      <motion.header
        className="hero-header"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
      >
        <img
          src={coverPhoto}
          alt=""
          className="hero-banner-bg"
          aria-hidden="true"
        />
        <div className="hero-banner-overlay"></div>
        <div className="hero-header-content">
          <div className="hero-intro-text">
            <h1 className="hero-name font-serif">Hey, I&apos;m Apurba.</h1>
            <p className="subtitle hero-subtitle">
              Software Engineer passionate about building modern web
              applications, intelligent automation, and meaningful digital
              experiences.
            </p>
          </div>
          <motion.div
            className="hero-avatar-wrap"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT_EXPO }}
          >
            <img
              src={profileImage}
              alt="Apurba Dutta"
              className="hero-avatar"
              width="116"
              height="116"
              loading="eager"
              decoding="async"
            />
            <span
              className="hero-online-indicator"
              title="Available for work"
              aria-label="Online status: Available for work"
            ></span>
          </motion.div>
        </div>
      </motion.header>

      {/* ── ABOUT SECTION ── */}
      <motion.section
        className="page-section"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.36, delay: 0.06, ease: EASE_OUT_EXPO }}
      >
        <h2 className="section-heading">About</h2>
        <p className="about-lead">
          A passionate full-stack developer who lives in code and terminal
          crafting modern, performant web applications.
        </p>
        <p className="about-secondary subtitle">
          I build full-stack web platforms, design intuitive interfaces, and
          automate business workflows. With hands-on experience in{" "}
          <span className="font-semibold text-highlight">
            React, Node.js, Express
          </span>
          , and <span className="font-semibold text-highlight">MongoDB</span>, I
          create products that are reliable, responsive, and a pleasure to use.
        </p>
      </motion.section>

      {/* ── CONNECT SECTION ── */}
      <motion.section
        className="page-section"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.36, delay: 0.1, ease: EASE_OUT_EXPO }}
      >
        <h2 className="section-heading">Connect</h2>
        <motion.div
          className="connect-pills"
          variants={staggerContainerVariants(0.03, 0.08)}
          initial="hidden"
          animate="visible"
        >
          {connectLinks.map((item) => (
            <motion.a
              key={item.name}
              href={item.url}
              download={item.download || undefined}
              target={item.download ? undefined : "_blank"}
              rel={item.download ? undefined : "noopener noreferrer"}
              variants={staggerItemVariants}
              whileHover={HOVER_LIFT}
              whileTap={TAP_PRESS}
              className={
                item.isPrimary
                  ? "pill-btn pill-btn-primary"
                  : "pill-btn pill-btn-secondary"
              }
            >
              <span>{item.name}</span>
              {item.download ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="pill-icon"
                  aria-hidden="true"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="pill-icon"
                  aria-hidden="true"
                >
                  <path d="M7 7h10v10"></path>
                  <path d="M7 17 17 7"></path>
                </svg>
              )}
            </motion.a>
          ))}
        </motion.div>
      </motion.section>

      {/* ── WORK EXPERIENCE (LinkedIn-inspired timeline) ── */}
      <motion.section
        className="page-section"
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        variants={staggerContainerVariants(0.06)}
      >
        <motion.h2 className="section-heading" variants={staggerItemVariants}>
          Experience
        </motion.h2>
        <div className="experience-shell">
          {experiences.map((company) => {
            const totalDuration = formatCompanyTotalDuration(company.positions);
            return (
              <motion.article
                key={company.id}
                className="exp-company-block"
                variants={staggerItemVariants}
              >
                {/* Company Header */}
                <div className="exp-company-header">
                  <div className="exp-logo-wrap">
                    <img
                      src={company.logo}
                      alt={`${company.company} logo`}
                      className="exp-logo"
                      width="44"
                      height="44"
                      loading="lazy"
                    />
                  </div>
                  <div className="exp-company-meta">
                    <h3 className="exp-company-name">{company.company}</h3>
                    <p className="exp-company-sub">
                      <span>{totalDuration}</span>
                      {company.location && (
                        <>
                          <span className="exp-meta-sep" aria-hidden="true">
                            ·
                          </span>
                          <span>{company.location}</span>
                        </>
                      )}
                    </p>
                  </div>
                </div>

                {/* Positions Timeline */}
                <motion.div
                  className="exp-positions-list"
                  variants={staggerContainerVariants(0.06)}
                >
                  {company.positions.map((pos, idx) => {
                    const isLast = idx === company.positions.length - 1;
                    const isCurrent = pos.endDate === null;
                    const positionTimeline = formatPositionTimeline(
                      pos.startDate,
                      pos.endDate
                    );
                    return (
                      <motion.div
                        key={pos.id}
                        variants={staggerItemVariants}
                        className={`exp-position-item ${isLast ? "is-last" : ""}`}
                      >
                        <div className="exp-timeline-rail" aria-hidden="true">
                          <span
                            className={`exp-timeline-dot ${
                              isCurrent ? "is-current" : ""
                            }`}
                          ></span>
                          {!isLast && <span className="exp-timeline-line"></span>}
                        </div>

                        <div className="exp-position-content">
                          <div className="exp-position-top">
                            <h4 className="exp-role-title">{pos.title}</h4>
                            {isCurrent && (
                              <span className="exp-status-badge">
                                <span
                                  className="exp-pulse-dot"
                                  aria-hidden="true"
                                ></span>
                                Present
                              </span>
                            )}
                          </div>

                          <p className="exp-role-meta">
                            <span>{pos.employmentType}</span>
                            <span className="exp-meta-sep" aria-hidden="true">
                              ·
                            </span>
                            <span>{positionTimeline}</span>
                          </p>

                          {pos.location && (
                            <p className="exp-role-location">{pos.location}</p>
                          )}

                          {pos.responsibilities &&
                            pos.responsibilities.length > 0 && (
                              <ul className="exp-responsibilities">
                                {pos.responsibilities.map((item, rIdx) => (
                                  <li key={rIdx}>{item}</li>
                                ))}
                              </ul>
                            )}

                          {pos.skills && pos.skills.length > 0 && (
                            <div className="exp-tag-group">
                              {pos.skills.map((skill) => (
                                <span key={skill} className="tag-badge">
                                  {skill}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </motion.article>
            );
          })}
        </div>
      </motion.section>

      {/* ── TECH STACK ── */}
      <motion.section
        className="page-section"
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        variants={staggerContainerVariants(0.02)}
      >
        <motion.h2 className="section-heading" variants={staggerItemVariants}>
          Tech Stack
        </motion.h2>
        <div className="tech-stack-grid">
          {techStack.map((tech) => (
            <motion.div
              key={tech.name}
              variants={staggerItemVariants}
              whileHover={HOVER_LIFT}
              className="tech-card card-hover"
            >
              <div className="tech-icon-wrap">{tech.icon}</div>
              <span className="tech-label">{tech.name}</span>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ── FEATURED PROJECTS ── */}
      <motion.section
        className="page-section"
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        variants={staggerContainerVariants(0.05)}
      >
        <motion.h2 className="section-heading" variants={staggerItemVariants}>
          Projects
        </motion.h2>
        <div className="projects-grid">
          {featuredProjects.map((project) => (
            <motion.a
              key={project.id}
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              variants={staggerItemVariants}
              whileHover={HOVER_LIFT}
              whileTap={TAP_PRESS}
              className="ref-project-card card-hover"
            >
              <div className="ref-project-thumb">
                <img
                  src={project.backgroundImage}
                  alt={project.title}
                  className="ref-thumb-img"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="ref-project-header">
                <span className="ref-project-title">{project.title}</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="ref-project-arrow"
                  aria-hidden="true"
                >
                  <path d="M7 7h10v10"></path>
                  <path d="M7 17 17 7"></path>
                </svg>
              </div>
              <p className="ref-project-cat">{project.category}</p>
              <p className="ref-project-desc">{project.description}</p>
            </motion.a>
          ))}
        </div>
      </motion.section>

      {/* ── FINDING SOMETHING ELSE? ── */}
      <ScrollReveal className="page-section" style={{ marginTop: "3.5rem" }}>
        <h2 className="section-heading no-dot">Finding Something Else?</h2>
        <p className="finding-links">
          Check out my{" "}
          <button
            type="button"
            className="link-accent link-btn"
            onClick={() => navigate("/project")}
          >
            <span>Projects</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 7h10v10"></path>
              <path d="M7 17 17 7"></path>
            </svg>
          </button>
          , browse the{" "}
          <button
            type="button"
            className="link-accent link-btn"
            onClick={() => navigate("/archive")}
          >
            <span>Archive</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 7h10v10"></path>
              <path d="M7 17 17 7"></path>
            </svg>
          </button>
          , or leave a note on the{" "}
          <button
            type="button"
            className="link-accent link-btn"
            onClick={() => navigate("/guestbook")}
          >
            <span>Guestbook</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 7h10v10"></path>
              <path d="M7 17 17 7"></path>
            </svg>
          </button>
          .
        </p>
      </ScrollReveal>
    </div>
  );
}
