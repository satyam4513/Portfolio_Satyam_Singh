"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight, FiGithub, FiLinkedin, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import type { PortfolioData } from "@/data/portfolio";
import { AnimatedBackground } from "@/components/animated-background";

type HeroSectionProps = {
  data: PortfolioData;
};

export function HeroSection({ data }: HeroSectionProps) {
  return (
    <section className="hero-section" id="home">
      <AnimatedBackground />
      <div className="hero-overlay" />
      <div className="hero-grid">
        <div className="hero-content">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <span className="hero-kicker">{data.role}</span>
            <h1>{data.title}</h1>
            <p className="hero-intro">{data.intro}</p>
            <p>{data.summary}</p>
            <div className="hero-actions">
              <Link className="primary-button" href="#projects">
                Selected Work <FiArrowRight />
              </Link>
              <Link className="secondary-button" href={data.links.email}>
                Start a Conversation <FiMail />
              </Link>
            </div>
            <div className="hero-meta">
              <span>
                <FiMapPin />
                {data.location}
              </span>
              <span>
                <FiMail />
                {data.email}
              </span>
              <span>
                <FiPhone />
                {data.phone}
              </span>
            </div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="profile-card profile-card-hero">
              <div className="profile-image-wrap">
                <Image
                  src={data.profileImage}
                  alt={data.name}
                  fill
                  priority
                  sizes="(max-width: 768px) 320px, 420px"
                />
              </div>
              <div className="profile-card-body">
                <p>Profile</p>
                <h3>{data.name}</h3>
                <strong>{data.availability}</strong>
                <div className="highlight-strip">
                  {data.highlightStrip.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="stats-row">
              {data.stats.map((stat) => (
                <div className="stat-card" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>

            <div className="hero-socials">
              <Link href={data.links.github} target="_blank" rel="noreferrer">
                <FiGithub />
                GitHub
              </Link>
              <Link href={data.links.linkedin} target="_blank" rel="noreferrer">
                <FiLinkedin />
                LinkedIn
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
