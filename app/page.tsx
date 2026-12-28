"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import * as stylex from "@stylexjs/stylex";
import { Footer } from "@/components/SiteChrome";
import { portfolio } from "@/components/portfolioStyles";
import { useState } from "react";

const hoverSpring = { type: "spring", stiffness: 500, damping: 30 } as const;
const cardImageSizes =
  "(max-width: 559px) calc(100vw - 32px), (max-width: 809px) calc(100vw - 48px), (max-width: 1208px) calc(50vw - 48px), 556px";

type Project = {
  name: string;
  start: string;
  end: string;
  description?: string;
  href?: string;
  image?: string;
  icon?: string;
  large?: boolean;
  contentTop?: boolean;
};

const projects: Project[] = [
  {
    name: "Heywork",
    start: "2024",
    end: "NOW",
    description: "Building the future of human-agent collaboration in the new era of work.",
    image: "/assets/home/heywork.png",
    large: true,
  },
  {
    name: "Fable",
    start: "2022",
    end: "2024",
    description: "Defining the future of creative workflows.",
    href: "/projects/fable",
    image: "/assets/home/fable.png",
    large: true,
    contentTop: true,
  },
  { name: "Matter", start: "2023", end: "NOW", icon: "/assets/home/matter.avif" },
  { name: "Carefull", start: "2020", end: "2021", href: "/projects/carefull", icon: "/assets/home/carefull.png" },
  { name: "Wayfair", start: "2018", end: "2022", href: "/projects/wayfair", icon: "/assets/home/wayfair.avif" },
  { name: "YouTube", start: "2017", end: "2018", href: "/projects/youtube", icon: "/assets/home/youtube.avif" },
];

function ProjectCard({ project, eager }: { project: Project; eager: boolean }) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reduced = useReducedMotion();
  const active = hovered || focused;
  const transition = reduced ? { duration: 0 } : hoverSpring;
  const content = (
    <motion.article
      {...stylex.props(styles.card, project.large ? styles.largeCard : styles.smallCard, project.contentTop && styles.top)}
      initial={false}
      animate={{ scale: active && !reduced ? 1.03 : 1 }}
      transition={transition}
      onHoverStart={() => setHovered(window.matchMedia("(hover: hover)").matches)}
      onHoverEnd={() => setHovered(false)}
    >
      {project.image && (
        <Image
          {...stylex.props(styles.cardImage)}
          src={project.image}
          alt=""
          fill
          sizes={cardImageSizes}
          quality={90}
          loading="eager"
          fetchPriority={eager ? "high" : "auto"}
        />
      )}
      {!project.large && project.href && (
        <motion.div
          {...stylex.props(styles.highlight)}
          initial={false}
          animate={{ opacity: active ? 1 : 0 }}
          transition={transition}
        />
      )}
      <motion.div
        {...stylex.props(
          styles.action,
          project.large
            ? project.href ? styles.viewProject : styles.comingSoon
            : project.href ? styles.roundAction : styles.matterAction,
        )}
        initial={false}
        animate={{ opacity: active ? 1 : 0 }}
        transition={transition}
        aria-hidden={project.href ? true : undefined}
      >
        {!project.href ? "Coming Soon" : (
          <>
            {project.large && "View Project"}
            <span aria-hidden="true">-&gt;</span>
          </>
        )}
      </motion.div>
      <div {...stylex.props(styles.cardCopy, !project.large && styles.smallCopy)}>
        <h2 {...stylex.props(styles.cardTitle, project.large ? styles.largeTitle : styles.smallTitle)}>{project.name}</h2>
        {project.description && <p {...stylex.props(portfolio.body, styles.cardDescription)}>{project.description}</p>}
        <p {...stylex.props(portfolio.label, styles.meta, project.large ? styles.largeMeta : styles.smallMeta, !project.large && active && styles.bright)}>
          <span>{project.start}</span>
          <span {...stylex.props(portfolio.arrow)}>-&gt;</span>
          <span>{project.end}</span>
        </p>
      </div>
      {project.icon && (
        <Image {...stylex.props(styles.icon, active && styles.bright)} src={project.icon} alt="" width={40} height={32} unoptimized />
      )}
    </motion.article>
  );

  const gridItem = stylex.props(project.large && styles.featured);
  return project.href ? (
    <Link
      {...gridItem}
      href={project.href}
      onFocus={(event) => setFocused(event.currentTarget.matches(":focus-visible"))}
      onBlur={() => setFocused(false)}
    >
      {content}
    </Link>
  ) : (
    <div {...gridItem}>{content}</div>
  );
}

export default function HomePage() {
  return (
    <main {...stylex.props(portfolio.page)}>
      <h1 {...stylex.props(portfolio.title)}>Aaron Porter designs products &amp; systems to empower human agency.</h1>
      <section {...stylex.props(styles.grid)} aria-label="Selected work">
        {projects.map((project, index) => (
          <ProjectCard key={project.name} project={project} eager={index === 0} />
        ))}
      </section>
      <Footer />
    </main>
  );
}

const styles = stylex.create({
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    marginTop: 64,
    gap: 16,
    "@media (min-width: 560px) and (max-width: 809px)": { marginTop: 32, gap: 12 },
    "@media (max-width: 559px)": { gridTemplateColumns: "1fr", marginTop: 24 },
  },
  featured: { gridColumn: "1 / -1", "@media (min-width: 810px)": { gridColumn: "auto" } },
  card: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    width: "100%",
    padding: 40,
    overflow: "hidden",
    borderRadius: 8,
    isolation: "isolate",
    backgroundColor: "rgba(255,255,255,.07)",
    "@media (min-width: 810px) and (max-width: 1099px)": { padding: 32 },
    "@media (max-width: 809px)": { padding: 24 },
  },
  largeCard: {
    height: 700,
    justifyContent: "flex-end",
    "@media (min-width: 810px) and (max-width: 1099px)": { height: 550 },
    "@media (min-width: 560px) and (max-width: 809px)": { height: 560 },
    "@media (max-width: 559px)": { height: 450 },
  },
  top: { justifyContent: "flex-start" },
  smallCard: {
    height: 300,
    "@media (min-width: 810px) and (max-width: 1099px)": { height: 250 },
    "@media (max-width: 809px)": { height: 200 },
  },
  cardImage: { zIndex: -1, objectFit: "cover" },
  highlight: { position: "absolute", inset: 0, zIndex: -1, backgroundColor: "#e35e17" },
  cardCopy: { display: "flex", flexDirection: "column", gap: 4 },
  smallCopy: { gap: 8 },
  cardTitle: { margin: 0, fontSize: 32, fontWeight: 400, lineHeight: "38.4px" },
  largeTitle: { color: "#000", fontFamily: "Suisse Intl Medium, Helvetica, Arial, sans-serif" },
  smallTitle: {
    "@media (min-width: 810px) and (max-width: 1099px)": { fontSize: 24, lineHeight: "28.8px" },
    "@media (max-width: 809px)": { fontSize: 20, lineHeight: "24px" },
  },
  cardDescription: { margin: 0, color: "rgba(0,0,0,.65)", textWrap: "balance" },
  meta: { display: "flex", alignItems: "center", gap: 8, margin: 0 },
  largeMeta: { paddingTop: 12, color: "rgba(0,0,0,.6)" },
  smallMeta: { height: 16, opacity: 0.46, transition: "opacity 150ms ease" },
  icon: { marginBlock: 4, objectFit: "contain", opacity: 0.7, transition: "opacity 150ms ease" },
  bright: { opacity: 1 },
  action: {
    position: "absolute",
    right: 40,
    bottom: 40,
    height: 48,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderRadius: 100,
    backgroundColor: "rgba(255,255,255,.1)",
    fontFamily: "Inter, Arial, sans-serif",
    fontSize: 16,
    lineHeight: "19.2px",
    pointerEvents: "none",
  },
  viewProject: { paddingInline: "20px 16px", backgroundColor: "#e35e17" },
  roundAction: { width: 48, right: 32, bottom: 36 },
  matterAction: { right: 36, bottom: 36, paddingInline: "20px 16px" },
  comingSoon: {
    paddingInline: 16,
    color: "#000",
    backgroundColor: "rgba(0,0,0,.1)",
    "@media (max-width: 1099px)": { top: 24, bottom: "auto", right: 24 },
  },
});
