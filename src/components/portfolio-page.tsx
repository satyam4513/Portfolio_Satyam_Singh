"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiMoon, FiSun } from "react-icons/fi";
import type { PortfolioData } from "@/data/portfolio";
import { EducationContactSection } from "./portfolio/education-contact-section";
import { ExperienceSection } from "./portfolio/experience-section";
import { FooterSection } from "./portfolio/footer-section";
import { HeroSection } from "./portfolio/hero-section";
import { ImpactSection } from "./portfolio/impact-section";
import { ProjectsSection } from "./portfolio/projects-section";
import { SkillsSection } from "./portfolio/skills-section";

type PortfolioPageProps = {
  data: PortfolioData;
};

export function PortfolioPage({ data }: PortfolioPageProps) {
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    if (typeof window === "undefined") {
      return "dark";
    }

    const savedTheme = window.localStorage.getItem("portfolio-theme");

    if (savedTheme === "light" || savedTheme === "dark") {
      return savedTheme;
    }

    return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  }

  return (
    <main className="portfolio-shell">
      <motion.nav
        className="topbar"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <a className="brand-mark" href="#home">
          <span>SS</span>
          <div>
            <p>{data.name}</p>
            <strong>Portfolio</strong>
          </div>
        </a>
        <div className="topbar-links">
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Stack</a>
          <a href="#contact">Contact</a>
        </div>
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          suppressHydrationWarning
        >
          {theme === "light" ? <FiMoon /> : <FiSun />}
          <span suppressHydrationWarning>{theme === "light" ? "Dark" : "Light"}</span>
        </button>
      </motion.nav>

      <HeroSection data={data} />
      <ImpactSection data={data} />
      <ExperienceSection data={data} />
      <ProjectsSection data={data} />
      <SkillsSection data={data} />
      <EducationContactSection data={data} />
      <FooterSection data={data} />
    </main>
  );
}
