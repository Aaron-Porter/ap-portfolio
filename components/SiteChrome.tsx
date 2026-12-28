"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import * as stylex from "@stylexjs/stylex";
import { useEffect, useId, useRef, useState } from "react";
import { portfolio } from "./portfolioStyles";

const email = "aaron@aaronporter.io";

export function FloatingNav() {
  const pathname = usePathname();
  if (pathname.startsWith("/archive/2016")) return null;

  return (
    <nav {...stylex.props(styles.nav)} aria-label="Primary navigation">
      <div {...stylex.props(styles.navTrack)}>
        {["Work", "About"].map((name) => {
          const href = name === "Work" ? "/" : "/about";
          const active = pathname === href;
          return (
            <Link
              key={href}
              {...stylex.props(portfolio.body, styles.pill, styles.navItem, active && styles.active)}
              href={href}
              aria-current={active ? "page" : undefined}
              onNavigate={(event) => {
                if (!active) return;
                event.preventDefault();
                window.scrollTo({ top: 0, behavior: "instant" });
              }}
            >
              {name}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export function Footer({ inlineTablet = false }: { inlineTablet?: boolean }) {
  const address = useRef<HTMLSpanElement>(null);
  const [status, setStatus] = useState<"copied" | "manual" | null>(null);
  const reset = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(reset.current), []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      // Keep a usable address in embedded browsers that disallow clipboard writes.
      if (address.current) window.getSelection()?.selectAllChildren(address.current);
      setStatus("manual");
    }
    window.clearTimeout(reset.current);
    reset.current = window.setTimeout(() => setStatus(null), 2500);
  }

  return (
    <footer {...stylex.props(portfolio.body, styles.footer, !inlineTablet && styles.stackOnTablet)}>
      <div {...stylex.props(styles.contact)}>
        <button
          {...stylex.props(styles.pill, styles.email)}
          type="button"
          onClick={copyEmail}
          aria-label={`Copy ${email}`}
        >
          <svg {...stylex.props(styles.copyIcon)} width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            {status === "copied" ? (
              <path d="m4 12 5 5L20 6" stroke="currentColor" strokeWidth="2" fill="none" />
            ) : (
              <path d="M16 1H4a2 2 0 0 0-2 2v14h2V3h12V1Zm3 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Zm0 16H8V7h11v14Z" fill="currentColor" />
            )}
          </svg>
          <span ref={address} {...stylex.props(styles.address)}>{email}</span>
        </button>
        <span {...stylex.props(styles.status)} role="status">
          {status === "manual" ? "Select and copy the address" : status === "copied" ? "Email copied" : ""}
        </span>
      </div>
      <a {...stylex.props(styles.pill)} href="https://twitter.com/Aaron_porter" target="_blank" rel="noreferrer">
        Twitter
      </a>
      <a {...stylex.props(styles.pill)} href="https://www.linkedin.com/in/aaporter/" target="_blank" rel="noreferrer">
        Linkedin
      </a>
    </footer>
  );
}

export function MediaNote({ caption }: { caption: string }) {
  const [expanded, setExpanded] = useState(false);
  const reduced = useReducedMotion();
  const id = useId();
  const hovering = useRef(false);

  return (
    <motion.button
      {...stylex.props(styles.mediaButton)}
      type="button"
      aria-label={expanded ? "Hide image note" : "Show image note"}
      aria-describedby={expanded ? id : undefined}
      aria-expanded={expanded}
      aria-controls={id}
      onHoverStart={() => {
        // Touch browsers can synthesize mouse enters as images scroll under a tap.
        if (!window.matchMedia("(hover: hover)").matches) return;
        hovering.current = true;
        setExpanded(true);
      }}
      onHoverEnd={() => {
        if (!hovering.current) return;
        hovering.current = false;
        setExpanded(false);
      }}
      onClick={(event) => {
        if (!hovering.current || event.detail === 0) setExpanded((open) => !open);
      }}
      onBlur={() => setExpanded(false)}
      onKeyDown={(event) => {
        if (event.key === "Escape") setExpanded(false);
      }}
    >
      <motion.span
        {...stylex.props(styles.mediaNote, expanded && styles.expanded)}
        layout={!reduced}
        initial={false}
        animate={{ borderRadius: expanded ? 8 : 12 }}
        transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 30 }}
      >
        <motion.span
          id={id}
          hidden={!expanded}
          initial={false}
          animate={{ opacity: expanded ? 1 : 0 }}
          transition={reduced ? { duration: 0 } : { duration: 0.18, delay: 0.05 }}
        >
          {caption}
        </motion.span>
        {!expanded && (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M10.667 10.958H12v9.334h1.334" stroke="#fff" strokeWidth="2.667" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12 6.958a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" fill="#fff" />
          </svg>
        )}
      </motion.span>
    </motion.button>
  );
}

const styles = stylex.create({
  nav: {
    position: "fixed",
    zIndex: 50,
    left: 0,
    right: 0,
    bottom: "max(36px, env(safe-area-inset-bottom))",
    width: "max-content",
    marginInline: "auto",
    borderRadius: 100,
    backgroundColor: "#000",
    boxShadow: "rgba(0,0,0,.59) 0 .602187px .421531px -1.25px, rgba(0,0,0,.52) 0 2.28853px 1.60197px -2.5px, rgba(0,0,0,.21) 0 10px 7px -3.75px",
  },
  navTrack: {
    display: "flex",
    gap: 4,
    padding: 4,
    borderRadius: 100,
    backgroundColor: "rgba(255,255,255,.15)",
    boxShadow: "inset 0 0 0 1px rgba(255,255,255,.07)",
  },
  pill: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "12px 16px",
    borderRadius: 100,
    color: "rgba(255,255,255,.7)",
    backgroundColor: { default: "transparent", ":hover": "rgba(255,255,255,.07)" },
    transition: "color 180ms ease, background-color 180ms ease",
  },
  navItem: { height: 40 },
  active: { color: "#000", backgroundColor: { default: "#fff", ":hover": "#fff" } },
  footer: {
    display: "flex",
    alignItems: "center",
    gap: 16,
    marginTop: 80,
    paddingBottom: 120,
    "@media (max-width: 559px)": {
      alignItems: "flex-start",
      flexDirection: "column",
      marginTop: 40,
      paddingBottom: 180,
    },
  },
  stackOnTablet: {
    "@media (min-width: 560px) and (max-width: 809px)": {
      alignItems: "flex-start",
      flexDirection: "column",
      marginTop: 40,
      paddingBottom: 180,
    },
  },
  contact: { position: "relative" },
  email: { height: 48, gap: 10, borderWidth: 0, cursor: "pointer", letterSpacing: "inherit" },
  copyIcon: { flexShrink: 0, color: "rgba(255,255,255,.4)" },
  address: { userSelect: "all" },
  status: { position: "absolute", bottom: "100%", left: 16, fontSize: 13, whiteSpace: "nowrap" },
  mediaButton: {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    borderWidth: 0,
    padding: 0,
    backgroundColor: "transparent",
    cursor: "pointer",
    containerType: "size",
    touchAction: "manipulation",
    outlineOffset: -4,
  },
  mediaNote: {
    position: "absolute",
    right: 40,
    bottom: 40,
    display: "grid",
    placeItems: "center",
    width: 24,
    height: 24,
    overflow: "hidden",
    backgroundColor: "#272727",
    fontFamily: "Inter, Arial, sans-serif",
    fontSize: 16,
    lineHeight: "19.2px",
    textAlign: "left",
  },
  expanded: {
    right: "clamp(8px, 100% - 340px, 40px)",
    bottom: "clamp(8px, 100% - 176px, 40px)",
    width: "min(332px, 100% - 16px)",
    height: "auto",
    maxHeight: "calc(100% - 16px)",
    padding: 16,
    justifyItems: "start",
    overflowY: "auto",
    "@container (max-width: 320px)": { fontSize: 14, lineHeight: "17px", padding: 10 },
    "@container (max-width: 200px)": { fontSize: 12, lineHeight: "15px", padding: 8 },
  },
});
