import { useNavigate, useLocation } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react";
import { SPRING_PILL } from "../Motion/motionVariants";
import "./Navigation.css";

const NAV_ITEMS = [
  {
    label: "Home",
    path: "/",
    isActive: (p) => p === "/",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"></path>
        <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
      </svg>
    ),
  },
  {
    label: "Projects",
    path: "/project",
    isActive: (p) => p === "/project",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m8 3 4 8 5-5 5 15H2L8 3z"></path>
      </svg>
    ),
  },
  {
    label: "Contact",
    path: "/contact",
    isActive: (p) => p === "/contact",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="4" width="20" height="16" rx="2"></rect>
        <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path>
      </svg>
    ),
  },
  {
    label: "Archive",
    path: "/archive",
    isActive: (p) => p.startsWith("/archive"),
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="21 8 21 21 3 21 3 8"></polyline>
        <rect x="1" y="3" width="22" height="5"></rect>
        <line x1="10" y1="12" x2="14" y2="12"></line>
      </svg>
    ),
  },
  {
    label: "Guestbook",
    path: "/guestbook",
    isActive: (p) => p === "/guestbook",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"></path>
        <path d="M6 6h10"></path>
        <path d="M6 10h10"></path>
      </svg>
    ),
  },
];

export default function Navigation() {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <nav aria-label="Primary" className="ref-nav-dock">
      {NAV_ITEMS.map((item) => {
        const active = item.isActive(currentPath);
        return (
          <motion.button
            key={item.path}
            type="button"
            className={`ref-nav-btn ${active ? "active" : ""}`}
            onClick={() => navigate(item.path)}
            aria-label={item.label}
            aria-current={active ? "page" : undefined}
            whileTap={{ scale: 0.92 }}
          >
            <span className="ref-nav-tooltip">{item.label}</span>
            <span className="ref-nav-icon-wrap">
              {active && (
                <motion.span
                  layoutId="nav-active-pill"
                  className="ref-nav-active-bg"
                  transition={SPRING_PILL}
                  aria-hidden="true"
                />
              )}
              <span className="ref-nav-icon-inner">{item.icon}</span>
            </span>
          </motion.button>
        );
      })}
    </nav>
  );
}
