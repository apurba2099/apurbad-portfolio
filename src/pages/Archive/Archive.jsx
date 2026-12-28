import { Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  staggerContainerVariants,
  staggerItemVariants,
} from "../../components/Motion/motionVariants";
import "./Archive.css";

const MotionLink = motion.create(Link);

const folders = [
  { label: "music", route: "/archive/music" },
  { label: "gallery", route: "/archive/gallery" },
];

export default function Archive() {

  return (
    <main className="archive-page-container">
      {/* Top Header with Back Button */}
      <div className="page-header-row">
        <Link className="back-icon-btn" to="/"
          aria-label="Go back"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m12 19-7-7 7-7"></path>
            <path d="M19 12H5"></path>
          </svg>
        </Link>
        <h1 className="section-heading !mb-0">Archives</h1>
      </div>

      {/* Folder Row */}
      <motion.div
        className="archive-folders-wrap"
        variants={staggerContainerVariants(0.07)}
        initial="hidden"
        animate="visible"
      >
        {folders.map((folder) => (
          <MotionLink
            key={folder.label}
            className="ref-folder-card card-hover"
            variants={staggerItemVariants}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.97 }}
            to={folder.route}
            aria-label={`Open ${folder.label} folder`}
          >
            <span className="ref-folder-icon-wrap">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 640 640"
                width="64"
                height="48"
                className="ref-folder-svg"
              >
                <path
                  fill="var(--text-muted)"
                  d="M128 512L512 512C547.3 512 576 483.3 576 448L576 208C576 172.7 547.3 144 512 144L362.7 144C355.8 144 349 141.8 343.5 137.6L305.1 108.8C294 100.5 280.5 96 266.7 96L128 96C92.7 96 64 124.7 64 160L64 448C64 483.3 92.7 512 128 512z"
                ></path>
              </svg>
            </span>
            <span className="ref-folder-name font-mono">{folder.label}</span>
          </MotionLink>
        ))}
      </motion.div>
    </main>
  );
}
