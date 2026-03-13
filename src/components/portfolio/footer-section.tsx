"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import type { PortfolioData } from "@/data/portfolio";

type FooterSectionProps = {
  data: PortfolioData;
};

export function FooterSection({ data }: FooterSectionProps) {
  return (
    <footer className="footer-section">
      <motion.div
        className="footer-content"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="footer-brand">
          <h3>{data.name}</h3>
          <p>{data.title}</p>
        </div>
        <div className="footer-links">
          <Link href="#experience">Experience</Link>
          <Link href="#projects">Projects</Link>
          <Link href="#skills">Skills</Link>
          <Link href="#contact">Contact</Link>
        </div>
        <div className="footer-socials">
          <Link href={data.links.github} target="_blank" rel="noreferrer">
            <FiGithub />
          </Link>
          <Link href={data.links.linkedin} target="_blank" rel="noreferrer">
            <FiLinkedin />
          </Link>
          <Link href={data.links.email}>
            <FiMail />
          </Link>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} {data.name}. All rights reserved.</p>
        </div>
      </motion.div>
    </footer>
  );
}