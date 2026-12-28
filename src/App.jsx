import { lazy, Suspense } from "react";
import { Routes, Route, useLocation, Link } from "react-router-dom";
import { AnimatePresence, MotionConfig } from "motion/react";
import Navigation from "./components/Navigation/Navigation.jsx";
import ThemeSwitcher from "./components/ThemeSwitcher/ThemeSwitcher.jsx";
import { PageTransition } from "./components/Motion/MotionPrimitives.jsx";
import Home from "./pages/Home/Home.jsx";
const Project = lazy(() => import("./pages/Project/Project.jsx"));
const Contact = lazy(() => import("./pages/Contact/Contact.jsx"));
const Archive = lazy(() => import("./pages/Archive/Archive.jsx"));
const ArchiveGallery = lazy(() => import("./pages/Archive/ArchiveGallery.jsx"));
const ArchiveMusic = lazy(() => import("./pages/Archive/ArchiveMusic.jsx"));
const Guestbook = lazy(() => import("./pages/Guestbook/Guestbook.jsx"));
import ScrollToTop from "./components/Navigation/ScrollToTop.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import { usePageTitle } from "./hooks/usePageTitle.js";
import "./index.css";

function AnimatedRoutes() {
  const location = useLocation();
  usePageTitle();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <PageTransition key={location.pathname}>
        <Suspense fallback={<p role="status" className="route-loading">Loading page…</p>}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/project" element={<Project />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/archive" element={<Archive />} />
          <Route path="/archive/gallery" element={<ArchiveGallery />} />
          <Route path="/archive/music" element={<ArchiveMusic />} />
          <Route path="/guestbook" element={<Guestbook />} />
          <Route path="*" element={<main className="home-container"><h1>Page not found</h1><p><Link className="link-accent" to="/">Return home</Link></p></main>} />
        </Routes>
        </Suspense>
      </PageTransition>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <ScrollToTop />
        <ThemeSwitcher />
        <AnimatedRoutes />
        <Navigation />
      </ThemeProvider>
    </MotionConfig>
  );
}
