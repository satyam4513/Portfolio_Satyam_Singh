"use client";

import { motion } from "framer-motion";
import type { PropsWithChildren, ReactNode } from "react";

type SectionShellProps = PropsWithChildren<{
  id?: string;
  className?: string;
  intro: ReactNode;
  bodyClassName?: string;
}>;

export function SectionShell({ id, className, intro, bodyClassName, children }: SectionShellProps) {
  return (
    <motion.section
      id={id}
      className={["content-section", className].filter(Boolean).join(" ")}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="section-layout">
        <div className="section-intro">{intro}</div>
        <div className={["section-body", bodyClassName].filter(Boolean).join(" ")}>{children}</div>
      </div>
    </motion.section>
  );
}
