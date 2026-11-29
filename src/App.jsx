import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig } from "motion/react";
import Navigation from "./components/Navigation/Navigation.jsx";
import ThemeSwitcher from "./components/ThemeSwitcher/ThemeSwitcher.jsx";
import { PageTransition } from "./components/Motion/MotionPrimitives.jsx";
import Home from "./pages/Home/Home.jsx";
import Project from "./pages/Project/Project.jsx";
import Contact from "./pages/Contact/Contact.jsx";
import Archive from "./pages/Archive/Archive.jsx";
import ArchiveGallery from "./pages/Archive/ArchiveGallery.jsx";
import ArchiveMusic from "./pages/Archive/ArchiveMusic.jsx";
import Guestbook from "./pages/Guestbook/Guestbook.jsx";
import ScrollToTop from "./components/Navigation/ScrollToTop.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import "./index.css";

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <PageTransition key={location.pathname}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/project" element={<Project />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/archive" element={<Archive />} />
          <Route path="/archive/gallery" element={<ArchiveGallery />} />
          <Route path="/archive/music" element={<ArchiveMusic />} />
          <Route path="/guestbook" element={<Guestbook />} />
        </Routes>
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
