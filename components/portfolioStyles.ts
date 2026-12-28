import * as stylex from "@stylexjs/stylex";

// Shared by the current portfolio only. The 2016 archive has its own scale.
export const portfolio = stylex.create({
  page: {
    width: "100%",
    maxWidth: 1208,
    minHeight: "100vh",
    marginInline: "auto",
    padding: "120px 40px 0",
    "@media (min-width: 560px) and (max-width: 809px)": { padding: "100px 24px 0" },
    "@media (max-width: 559px)": { padding: "80px 16px 0" },
  },
  title: {
    margin: 0,
    color: "#fff",
    fontSize: 40,
    fontWeight: 400,
    lineHeight: "44px",
    textWrap: "balance",
    "@media (min-width: 810px) and (max-width: 1099px)": { fontSize: 36, lineHeight: "39.6px" },
    "@media (min-width: 560px) and (max-width: 809px)": { fontSize: 24, lineHeight: "26.4px" },
    "@media (max-width: 559px)": { fontSize: 20, lineHeight: "22px" },
  },
  body: {
    fontSize: 16,
    lineHeight: "22.4px",
    letterSpacing: ".01em",
    "@media (min-width: 560px) and (max-width: 809px)": { fontSize: 15, lineHeight: "21px" },
    "@media (max-width: 559px)": { fontSize: 14, lineHeight: "19.6px" },
  },
  label: {
    fontFamily: "Suisse Intl Mono Regular, ui-monospace, SFMono-Regular, monospace",
    fontSize: 14,
    lineHeight: "15.4px",
    textTransform: "uppercase",
    "@media (min-width: 810px) and (max-width: 1199px)": { fontSize: 12, lineHeight: "13.2px" },
    "@media (max-width: 809px)": { fontSize: 10, lineHeight: "11px" },
  },
  arrow: {
    fontFamily: "Inter, Arial, sans-serif",
    "@media (min-width: 640px) and (max-width: 809px)": { fontSize: 12, lineHeight: "13.2px" },
  },
});
