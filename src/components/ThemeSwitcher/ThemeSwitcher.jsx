// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react";
import { useTheme } from "../../context/ThemeContext";
import { SPRING_PILL } from "../Motion/motionVariants";
import "./ThemeSwitcher.css";

const THEME_OPTIONS = [
  {
    id: "light",
    label: "Light",
    title: "Light mode",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2" />
        <path d="M12 20v2" />
        <path d="m4.93 4.93 1.41 1.41" />
        <path d="m17.66 17.66 1.41 1.41" />
        <path d="M2 12h2" />
        <path d="M20 12h2" />
        <path d="m6.34 17.66-1.41 1.41" />
        <path d="m19.07 4.93-1.41 1.41" />
      </svg>
    ),
  },
  {
    id: "dark",
    label: "Dark",
    title: "Dark mode",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
      </svg>
    ),
  },
  {
    id: "system",
    label: "System",
    title: "System default",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="20" height="14" x="2" y="3" rx="2" />
        <line x1="8" x2="16" y1="21" y2="21" />
        <line x1="12" x2="12" y1="17" y2="21" />
      </svg>
    ),
  },
];

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <div
      className="theme-switcher"
      role="radiogroup"
      aria-label="Theme preference"
    >
      {THEME_OPTIONS.map((option) => {
        const isActive = theme === option.id;
        return (
          <motion.button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={isActive}
            aria-label={option.title}
            title={option.title}
            className={`theme-switcher-btn ${isActive ? "active" : ""}`}
            onClick={() => setTheme(option.id)}
            whileTap={{ scale: 0.92 }}
          >
            {isActive && (
              <motion.span
                layoutId="theme-active-pill"
                className="theme-switcher-active-bg"
                transition={SPRING_PILL}
                aria-hidden="true"
              />
            )}
            <span className="theme-switcher-icon">{option.icon}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
