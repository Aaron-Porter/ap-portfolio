import Image from "next/image";
import * as stylex from "@stylexjs/stylex";
import type { IconName, MediaItem, Project } from "@/lib/projects";
import { Footer, MediaNote } from "@/components/SiteChrome";
import { portfolio } from "./portfolioStyles";
import { ProjectVideo } from "./ProjectVideo";

export function ProjectCaseStudy({ project }: { project: Project }) {
  return (
    <main {...stylex.props(portfolio.page)}>
      <header>
        <p {...stylex.props(portfolio.label, styles.eyebrow)}>
          <span>{project.name}</span>
          <span>{"\u00a0·\u00a0"}</span>
          <span>{project.role}</span>
          <span>{"\u00a0·\u00a0"}</span>
          <span>{project.start}</span>
          <span {...stylex.props(portfolio.arrow, styles.eyebrowArrow)}>-&gt;</span>
          <span>{project.end}</span>
        </p>
        <h1 {...stylex.props(portfolio.title, styles.title)}>{project.title}</h1>
      </header>

      <aside {...stylex.props(portfolio.body, styles.note)}>
        <span {...stylex.props(styles.icon, styles.compactIcon)} aria-hidden="true">
          <svg {...stylex.props(styles.iconSvg, styles.compactSvg)} width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="m4.5 3.75 15 16.5m-4.978-5.475a3.75 3.75 0 0 1-5.045-5.55" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M6.937 6.43C3.115 8.367 1.5 12 1.5 12s3 6.75 10.5 6.75a11.075 11.075 0 0 0 5.062-1.181m2.496-1.716C21.602 14.023 22.5 12 22.5 12s-3-6.75-10.5-6.75a11.64 11.64 0 0 0-1.938.157" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12.706 8.316a3.753 3.753 0 0 1 3.028 3.331" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <p {...stylex.props(styles.noteText)}>
          Aspects of this project are confidential &amp; can’t be displayed publicly. If you’d like to know more about my process,
          schedule a portfolio presentation.
        </p>
      </aside>

      <Media media={project.hero} hero />

      {project.about && (
        <section {...stylex.props(styles.section)}>
          <p {...stylex.props(portfolio.label, styles.sectionLabel)}>About the project</p>
          <div {...stylex.props(styles.aboutGrid)}>
            {project.about.map((item) => (
              <article key={item.title}>
                <h2 {...stylex.props(styles.aboutTitle)}>{item.title}</h2>
                <p {...stylex.props(portfolio.body, styles.aboutBody)}>{item.body}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {project.sections.map((section) => (
        <section key={section.title} {...stylex.props(styles.section)}>
          <div>
            <p {...stylex.props(portfolio.label, styles.sectionLabel)}>Highlight</p>
            <h2 {...stylex.props(styles.highlightTitle)}>{section.title}</h2>
          </div>

          <div {...stylex.props(styles.contentGrid)}>
            {section.items.map((item) =>
              "icon" in item ? (
                <article
                  key={item.caption}
                  {...stylex.props(styles.half, styles.captionCard, !section.roomyCards && styles.compactCard)}
                >
                  <span {...stylex.props(styles.icon, !section.roomyCards && styles.compactIcon)} aria-hidden="true">
                    <FeatureIcon name={item.icon} compact={!section.roomyCards} />
                  </span>
                  <p {...stylex.props(portfolio.body, styles.caption)}>{item.caption}</p>
                </article>
              ) : (
                <Media key={item.src} media={item} />
              ),
            )}
          </div>
        </section>
      ))}

      <Footer inlineTablet={project.slug !== "youtube"} />
    </main>
  );
}

function FeatureIcon({ name, compact }: { name: IconName; compact: boolean }) {
  const props = stylex.props(styles.iconSvg, compact && styles.compactSvg);
  if (name === "tree") {
    return <svg {...props} viewBox="0 0 24 24" fill="none"><path d="M6.75 9.375H3a.75.75 0 0 0-.75.75v3.75c0 .414.336.75.75.75h3.75a.75.75 0 0 0 .75-.75v-3.75a.75.75 0 0 0-.75-.75Zm13.5-5.625h-4.5a.75.75 0 0 0-.75.75V9c0 .414.336.75.75.75h4.5A.75.75 0 0 0 21 9V4.5a.75.75 0 0 0-.75-.75Zm0 10.5h-4.5A.75.75 0 0 0 15 15v4.5c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75V15a.75.75 0 0 0-.75-.75ZM7.5 12h3.75M15 17.25h-1.5A2.25 2.25 0 0 1 11.25 15V9a2.25 2.25 0 0 1 2.25-2.25H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  }
  if (name === "message") {
    return <svg {...props} viewBox="0 0 24 24" fill="none"><path d="M6.71 13.5 3 16.5v-12a.75.75 0 0 1 .75-.75h12a.75.75 0 0 1 .75.75v8.25a.75.75 0 0 1-.75.75H6.71Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M7.5 13.5v3.75a.75.75 0 0 0 .75.75h9.04L21 21V9a.75.75 0 0 0-.75-.75H16.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  }
  if (name === "refresh") {
    return <svg {...props} viewBox="0 0 24 24" fill="none"><path d="M16.516 9.348h4.5v-4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M6.166 6.166a8.25 8.25 0 0 1 11.667 0l3.182 3.182M7.484 14.652h-4.5v4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M17.834 17.834a8.25 8.25 0 0 1-11.668 0l-3.182-3.182" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  }
  if (name === "page") {
    return <svg {...props} viewBox="0 0 24 24" fill="none"><path d="M14.69 20.25H4.5a.75.75 0 0 1-.75-.75v-15a.75.75 0 0 1 .75-.75h15a.75.75 0 0 1 .75.75v10.19a.75.75 0 0 1-.22.53l-4.81 4.81a.75.75 0 0 1-.53.22Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M20.183 15H15v5.182" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  }
  if (name === "code") {
    return <svg {...props} viewBox="0 0 32 32" fill="none"><path d="m8 11-6 5 6 5m16-10 6 5-6 5M20 5l-8 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  }
  if (name === "pie") {
    return <svg {...props} viewBox="0 0 24 24" fill="none"><path d="M12 12V3m7.794 4.5-15.588 9M3.15 13.645A9.014 9.014 0 0 1 9 3.512v6.756l-5.85 3.377Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M12 3a9 9 0 1 1-7.76 13.56" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  }
  if (name === "folder") {
    return <svg {...props} viewBox="0 0 32 32" fill="none"><path d="M4 26V8a1 1 0 0 1 1-1h6.667a1 1 0 0 1 .6.2l3.466 2.6a1 1 0 0 0 .6.2H25a1 1 0 0 1 1 1v3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><path d="m4 26 3.749-9.371A1 1 0 0 1 8.677 16h6.02a1 1 0 0 0 .555-.168l2.496-1.664a1 1 0 0 1 .555-.168h10.31a1 1 0 0 1 .948 1.316L26 26H4Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  }
  if (name === "report") {
    return <svg {...props} viewBox="0 0 24 24" fill="none"><path d="M10.5 10.5h6m-6 3h6m3-9.75h-15a.75.75 0 0 0-.75.75v15c0 .414.336.75.75.75h15a.75.75 0 0 0 .75-.75v-15a.75.75 0 0 0-.75-.75Zm-12 0v16.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  }
  return <svg {...props} viewBox="0 0 32 32" fill="none"><path d="M16 28c6.627 0 12-5.373 12-12S22.627 4 16 4 4 9.373 4 16s5.373 12 12 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><path d="M21.197 19a6.004 6.004 0 0 1-10.394 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><path d="M11.5 15a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm9 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" fill="currentColor" /></svg>;
}

function imageSizes({ layout = "full", tabletSpan }: MediaItem) {
  const tablet = layout === "full" || tabletSpan === 4 ? "100vw - 48px"
    : tabletSpan === 3 ? "75vw - 40px" : "50vw - 32px";
  const desktop = {
    full: "(max-width: 1208px) calc(100vw - 80px), 1128px",
    half: "(max-width: 1208px) calc(50vw - 52px), 552px",
    third: "(max-width: 1208px) calc((100vw - 128px) / 3), 360px",
  };
  return `(max-width: 559px) calc(100vw - 32px), (max-width: 809px) calc(${tablet}), ${desktop[layout]}`;
}

function Media({ media, hero = false }: { media: MediaItem; hero?: boolean }) {
  return (
    <figure
      {...stylex.props(
        styles.media,
        media.type === "video" && stylex.defaultMarker(),
        media.layout === "half" ? styles.half : media.layout === "third" ? styles.third : styles.full,
        media.tabletSpan === 3 && styles.tabletWide,
        media.tabletSpan === 4 && styles.tabletFull,
      )}
      style={{ aspectRatio: media.ratio }}
    >
      {media.type === "video" ? (
        <ProjectVideo src={media.src} alt={media.alt} />
      ) : (
        <Image
          {...stylex.props(styles.image)}
          src={media.src}
          alt={media.alt}
          fill
          sizes={imageSizes(media)}
          quality={90}
          loading={hero ? "eager" : "lazy"}
          fetchPriority={hero ? "high" : undefined}
        />
      )}
      {media.caption && <MediaNote caption={media.caption} />}
    </figure>
  );
}

const styles = stylex.create({
  eyebrow: {
    display: "flex",
    alignItems: "center",
    margin: 0,
    color: "rgba(255,255,255,.46)",
  },
  eyebrowArrow: { marginInline: 8 },
  title: { marginTop: 16 },
  note: {
    display: "flex",
    alignItems: "center",
    gap: 24,
    margin: "40px 0 24px",
    padding: 24,
    borderRadius: 8,
    color: "#c4c4c4",
    backgroundColor: "rgba(255,255,255,.07)",
    "@media (min-width: 560px) and (max-width: 809px)": { marginTop: 32 },
    "@media (max-width: 559px)": {
      alignItems: "flex-start",
      flexDirection: "column",
      gap: 16,
      marginTop: 24,
    },
  },
  noteText: { margin: 0, textWrap: "balance" },
  icon: {
    flexShrink: 0,
    display: "grid",
    placeItems: "center",
    width: 48,
    height: 48,
    borderRadius: 100,
    color: "rgba(255,255,255,.7)",
    backgroundColor: "rgba(255,255,255,.07)",
  },
  compactIcon: {
    "@media (min-width: 560px) and (max-width: 1099px)": { width: 40, height: 40 },
    "@media (max-width: 559px)": { width: 32, height: 32 },
  },
  iconSvg: { width: 24, height: 24 },
  compactSvg: {
    "@media (min-width: 560px) and (max-width: 1099px)": { width: 20, height: 20 },
    "@media (max-width: 559px)": { width: 16, height: 16 },
  },
  media: {
    position: "relative",
    margin: 0,
    minWidth: 0,
    overflow: "hidden",
    borderRadius: 8,
    backgroundColor: "rgba(255,255,255,.07)",
  },
  image: { objectFit: "cover" },
  section: {
    marginTop: 144,
    "@media (min-width: 810px) and (max-width: 1099px)": { marginTop: 108 },
    "@media (min-width: 560px) and (max-width: 809px)": { marginTop: 80 },
    "@media (max-width: 559px)": { marginTop: 64 },
  },
  sectionLabel: { margin: 0, color: "#e35e17" },
  aboutGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: 40,
    marginTop: 32,
    "@media (min-width: 810px) and (max-width: 1099px)": { gap: 32, marginTop: 24 },
    "@media (min-width: 560px) and (max-width: 809px)": { gridTemplateColumns: "1fr", gap: 24 },
    "@media (max-width: 559px)": { gridTemplateColumns: "1fr", gap: 32 },
  },
  aboutTitle: {
    margin: "0 0 8px",
    fontSize: 20,
    fontWeight: 400,
    lineHeight: "22px",
    "@media (min-width: 560px) and (max-width: 809px)": { fontSize: 18, lineHeight: "19.8px" },
    "@media (max-width: 559px)": { fontSize: 16, lineHeight: "17.6px" },
  },
  aboutBody: { margin: 0, color: "rgba(255,255,255,.7)" },
  highlightTitle: {
    margin: "10px 0 0",
    fontSize: 32,
    fontWeight: 400,
    lineHeight: "38.4px",
    textWrap: "balance",
    "@media (min-width: 810px) and (max-width: 1099px)": { fontSize: 24, lineHeight: "28.8px" },
    "@media (max-width: 809px)": { fontSize: 20, lineHeight: "24px" },
  },
  contentGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(6, minmax(0, 1fr))",
    gap: 24,
    marginTop: 56,
    "@media (min-width: 810px) and (max-width: 1099px)": { marginTop: 40 },
    "@media (min-width: 560px) and (max-width: 809px)": {
      gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
      gap: 16,
      marginTop: 32,
    },
    "@media (max-width: 559px)": { gridTemplateColumns: "1fr", gap: 16, marginTop: 24 },
  },
  captionCard: {
    display: "flex",
    flexDirection: "column",
    gap: 24,
    padding: 32,
    borderRadius: 8,
    backgroundColor: "rgba(255,255,255,.07)",
  },
  compactCard: {
    "@media (min-width: 810px) and (max-width: 1099px)": { gap: 16 },
    "@media (min-width: 560px) and (max-width: 809px)": { padding: 24 },
    "@media (max-width: 559px)": { gap: 16, padding: 20 },
  },
  caption: { margin: 0, color: "#c4c4c4" },
  full: { gridColumn: "1 / -1" },
  half: {
    gridColumn: "span 3",
    "@media (min-width: 560px) and (max-width: 809px)": { gridColumn: "span 2" },
    "@media (max-width: 559px)": { gridColumn: "auto" },
  },
  third: { gridColumn: "span 2", "@media (max-width: 559px)": { gridColumn: "auto" } },
  tabletWide: { "@media (min-width: 560px) and (max-width: 809px)": { gridColumn: "span 3" } },
  tabletFull: { "@media (min-width: 560px) and (max-width: 809px)": { gridColumn: "1 / -1" } },
});
