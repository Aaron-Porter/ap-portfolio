import Image from "next/image";
import * as stylex from "@stylexjs/stylex";
import { Footer, MediaNote } from "@/components/SiteChrome";
import { portfolio } from "@/components/portfolioStyles";

const photos = [
  { src: "/assets/about/family.jpeg", eager: true, alt: "Aaron with his family", caption: "", tall: true },
  { src: "/assets/about/hiking.jpeg", alt: "Aaron carrying his child on a lakeside trail", caption: "Mini-me", tall: true },
  { src: "/assets/about/thinking.jpeg", eager: true, alt: "Aaron next to a sculpture of The Thinker", caption: "Never not thinking deeply.", tall: false },
  {
    src: "/assets/about/acadia.avif",
    alt: "Aaron working on a laptop at a campsite in Acadia National Park",
    caption: "Fitting in a bit of work in Acadia National Park. I'm really great at work life balance!",
    tall: false,
  },
];

const photoSizes =
  "(max-width: 559px) calc(50vw - 24px), (max-width: 1099px) calc(50vw - 40px), (max-width: 1208px) calc(50vw - 52px), 552px";

export default function AboutPage() {
  return (
    <main {...stylex.props(portfolio.page, styles.page)}>
      <h1 {...stylex.props(portfolio.title, styles.hero)}>
        Aaron Porter designs software &amp; systems.
        <br />
        Previously at <a {...stylex.props(styles.accent)} href="https://www.fable.app/" target="_blank" rel="noreferrer">Fable</a>,{" "}
        <a {...stylex.props(styles.accent)} href="https://getcarefull.com/" target="_blank" rel="noreferrer">Carefull</a>,{" "}
        <a {...stylex.props(styles.accent)} href="https://truetoform.design/" target="_blank" rel="noreferrer">TTF</a>, &amp;{" "}
        <a {...stylex.props(styles.accent)} href="https://google.com/" target="_blank" rel="noreferrer">Google</a>.
      </h1>

      <section {...stylex.props(portfolio.body, styles.biography)}>
        <div {...stylex.props(styles.copyColumn)}>
          <p {...stylex.props(styles.copy)}>
            I started designing at 13. Living in a rural area with a limited internet connection, I lugged our family’s iMac to a
            friend’s house to download a (totally legal) copy of adobe illustrator.
          </p>
          <p {...stylex.props(styles.copy)}>
            I’ve approached my career since then with a similar amount of vigour. Always seeking to learn, understand, and evolve. I
            find joy in the process of piecing together small parts of the built world. Guided by the hope that my work can help to
            create products that are subservient to the individual, systems that empower human agency, and experiences that foster
            understanding.
          </p>
        </div>
        <div {...stylex.props(styles.copyColumn)}>
          <p {...stylex.props(styles.copy)}>
            When I’m not designing, you can find me obsessively reading, spreadsheeting, or annoying my wife about my obsession of the
            month. Past episodes have included: optimization of tax-advantage investment accounts, the perfect t-shirt, correcting my
            broken body due to 10+ years of sitting at a computer, &amp; much more. Feel free to ask and I’ll fill you into the featured
            selection.
          </p>
          <p {...stylex.props(styles.copy)}>
            I’m currently based in Grand Rapids, Michigan. The city I went to college, met my wife, and a place that seems to
            consistently pull me back.
          </p>
        </div>
      </section>

      <section {...stylex.props(styles.photoGrid)} aria-label="Personal photographs">
        <div {...stylex.props(styles.photoColumn)}>
          {photos.slice(0, 2).map((photo) => (
            <Photo key={photo.src} photo={photo} />
          ))}
        </div>
        <div {...stylex.props(styles.photoColumn)}>
          {photos.slice(2).map((photo) => (
            <Photo key={photo.src} photo={photo} />
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}

function Photo({ photo }: { photo: (typeof photos)[number] }) {
  return (
    <figure {...stylex.props(styles.figure, photo.tall ? styles.tall : styles.short)}>
      <Image {...stylex.props(styles.photo)} src={photo.src} alt={photo.alt} fill sizes={photoSizes} quality={90} loading={photo.eager ? "eager" : "lazy"} />
      {photo.caption && <MediaNote caption={photo.caption} />}
    </figure>
  );
}

const styles = stylex.create({
  page: {
    "@media (min-width: 810px) and (max-width: 1099px)": { padding: "120px 24px 0 40px" },
    "@media (min-width: 560px) and (max-width: 809px)": { padding: "100px 24px 0 40px" },
    "@media (max-width: 559px)": { padding: "120px 16px 0" },
  },
  hero: {
    "@media (max-width: 559px)": { marginRight: 80 },
  },
  accent: {
    color: { default: "#e35e17", ":hover": "#0088ff", ":focus-visible": "#0088ff" },
    textDecoration: { default: "none", ":hover": "underline" },
  },
  biography: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: 40,
    marginTop: 40,
    color: "#c4c4c4",
    "@media (min-width: 560px) and (max-width: 809px)": { marginTop: 32 },
    "@media (max-width: 559px)": { gridTemplateColumns: "1fr", marginTop: 24 },
  },
  copyColumn: { display: "flex", flexDirection: "column", gap: "1.4em" },
  copy: { margin: 0 },
  photoGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: 24,
    marginTop: 40,
    "@media (max-width: 1099px)": { gap: 16 },
  },
  photoColumn: { display: "flex", flexDirection: "column", gap: "inherit" },
  figure: {
    position: "relative",
    width: "100%",
    margin: 0,
    overflow: "hidden",
    borderRadius: 8,
    backgroundColor: "rgba(255,255,255,.07)",
  },
  tall: { aspectRatio: "0.68" },
  short: { aspectRatio: "0.765073" },
  photo: { objectFit: "cover" },
});
