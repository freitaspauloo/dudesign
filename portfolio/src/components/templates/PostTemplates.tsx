import type { ReactNode } from "react";
import { assetPath } from "@/src/lib/asset-path";

/** Fixed originals from the 2x chat photos. Notion photos are inspiration only. Export is 1080×1350. */

type SourceFadeProps = {
  label: string;
  url: string;
};

type TitleCardProps = {
  title: string;
  description: string;
  media?: ReactNode;
  bar?: ReactNode;
};

type UrlProps = {
  url: string;
};

type SourceLineProps = {
  label: string;
  url: string;
};

type KeptProps = {
  status: string;
  url: string;
  detail: string;
};

type PixelCoverProps = {
  wordmark: string;
  pixel: string;
  fonts: string;
};

/** Match --tpl-dot-pitch, --tpl-dot-radius, and --tpl-dot-track in post-templates.css. */
const DOT = { pitch: 30.5, radius: 12.4, tracking: 126 };

const DOT_GLYPHS: Record<string, string[]> = {
  P: ["####.", "#...#", "#...#", "####.", "#....", "#....", "#...."],
  I: ["#....", "#....", "#....", "#....", "#....", "#....", "#...."],
  X: ["#...#", ".#.#.", "..#..", "..#..", "..#..", ".#.#.", "#...#"],
  E: ["#####", "#....", "#....", "####.", "#....", "#....", "#####"],
  L: ["#....", "#....", "#....", "#....", "#....", "#....", "#####"],
  F: ["#####", "#....", "#....", "####.", "#....", "#....", "#...."],
  O: [".###.", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."],
  N: ["#...#", "##..#", "#.#.#", "#..##", "#...#", "#...#", "#...#"],
  T: ["#####", "..#..", "..#..", "..#..", "..#..", "..#..", "..#.."],
  S: [".####", "#....", "#....", ".###.", "....#", "....#", "####."],
};

function breakOnDots(value: string) {
  const parts = value.split(".");
  return parts.map((part, index) => (
    <span key={`${part}-${index}`}>
      {part}
      {index < parts.length - 1 ? (
        <>
          .<wbr />
        </>
      ) : null}
    </span>
  ));
}

export function SourceFadeTemplate({ label, url }: SourceFadeProps) {
  return (
    <div className="pv-fill pv-tpl pv-tpl--ink">
      <div className="pv-sourcefade">
        <p className="pv-sourcefade__line">
          <span>{label}</span>
          <span className="pv-sourcefade__slash" aria-hidden="true">
            /
          </span>
          <strong>{url}</strong>
        </p>
      </div>
    </div>
  );
}

export function TitleCardTemplate({ title, description, media, bar }: TitleCardProps) {
  return (
    <div className="pv-fill pv-tpl pv-tpl--sheet">
      <div className="pv-titlecard">
        <div className="pv-titlecard__media">{media}</div>
        <div className="pv-titlecard__copy">
          <h2>{title}</h2>
          <p>{description}</p>
          {bar}
        </div>
      </div>
    </div>
  );
}

export function FramelineBitBar() {
  return (
    <div className="pv-bitbar">
      <div className="pv-bitbar__left">
        <FramelineMark className="pv-bitbar__mark" />
        <span>Frameline.ai</span>
        <BarIcon kind="heart" />
        <BarIcon kind="comment" />
        <BarIcon kind="bookmark" />
      </div>
      <BarIcon kind="next" />
    </div>
  );
}

/** Dark plate. The print stays intact. The link is the Notion site, not a subpage. */
export function PrintPlate({
  src,
  source,
  bar,
}: {
  src: string;
  source: { href: string; label: string };
  bar?: ReactNode;
}) {
  return (
    <div className="pv-fill pv-tpl pv-tpl--ink pv-tpl--plate">
      <div className="pv-plate pv-printplate">
        <div className="pv-printplate__stage">
          <img className="pv-printplate__img" src={assetPath(src)} alt="" />
          <a className="pv-mood-link" href={source.href}>
            {source.label}
          </a>
        </div>
        {bar}
      </div>
    </div>
  );
}

/** Cropped print, framed in the title card. Details stay; only the scale changes. */
export function MoodboardMedia() {
  return (
    <div className="pv-mood-frame">
      <img
        className="pv-mood-print"
        src={assetPath("/posts/moodboards-print.png")}
        alt=""
      />
      <a className="pv-mood-link" href="https://vibrant.design/">
        vibrant.design
      </a>
    </div>
  );
}

export function SourcePillTemplate({ url }: UrlProps) {
  return (
    <div className="pv-fill pv-tpl pv-tpl--ink">
      <div className="pv-pillcard">
        <p className="pv-pillcard__url">{url}</p>
      </div>
    </div>
  );
}

export function PlateTemplate() {
  return (
    <div className="pv-fill pv-tpl pv-tpl--ink pv-tpl--plate">
      <div className="pv-plate" />
    </div>
  );
}

export function SourceLineTemplate({ label, url }: SourceLineProps) {
  return (
    <div className="pv-fill pv-tpl pv-tpl--ink">
      <div className="pv-sourceline">
        <p className="pv-sourceline__line">
          <span>{label}</span>
          <strong>{url}</strong>
        </p>
      </div>
    </div>
  );
}

export function KeptTemplate({ status, url, detail }: KeptProps) {
  return (
    <div className="pv-fill pv-tpl pv-tpl--sheet">
      <div className="pv-kept">
        <div className="pv-kept__media" />
        <footer className="pv-kept__bar">
          <div className="pv-kept__status">
            <strong>{status}</strong>
            <span>{url}</span>
          </div>
          <p className="pv-kept__detail">{breakOnDots(detail)}</p>
        </footer>
      </div>
    </div>
  );
}

export function PixelCoverTemplate({ wordmark, pixel, fonts }: PixelCoverProps) {
  return (
    <div className="pv-fill pv-tpl pv-tpl--ink pv-tpl--pixel">
      <div
        className="pv-pixel-cover"
        style={{ backgroundImage: `url(${assetPath("/posts/pixel-cover-grain.png")})` }}
      >
        <div className="pv-pixel-cover__brand">
          <FramelineMark />
          <span>{wordmark}</span>
        </div>
        <div className="pv-pixel-cover__type">
          <DotWord text={pixel} lead />
          <DotWord text={fonts} />
        </div>
      </div>
    </div>
  );
}

function DotWord({ text, lead = false }: { text: string; lead?: boolean }) {
  const { pitch, radius, tracking } = DOT;
  const dots: { cx: number; cy: number }[] = [];
  let cursor = 0;

  for (const char of text.toUpperCase()) {
    const rows = DOT_GLYPHS[char];
    if (!rows) continue;
    let maxCol = 0;
    rows.forEach((row, rowIndex) => {
      [...row].forEach((cell, column) => {
        if (cell !== "#") return;
        dots.push({ cx: cursor + column * pitch, cy: rowIndex * pitch });
        maxCol = Math.max(maxCol, column);
      });
    });
    cursor += (maxCol + 1) * pitch + tracking;
  }

  const width = Math.max(cursor - tracking, pitch);
  const height = pitch * 6;

  return (
    <svg
      className={lead ? "pv-pixel-cover__dots pv-pixel-cover__dots--lead" : "pv-pixel-cover__dots"}
      viewBox={`${-radius} ${-radius} ${width + radius * 2} ${height + radius * 2}`}
      aria-hidden="true"
    >
      {dots.map((dot) => (
        <circle key={`${dot.cx}-${dot.cy}`} cx={dot.cx} cy={dot.cy} r={radius} />
      ))}
    </svg>
  );
}

function BarIcon({ kind }: { kind: "heart" | "comment" | "bookmark" | "next" }) {
  return (
    <svg className={`pv-bitbar__icon pv-bitbar__icon--${kind}`} viewBox="0 0 24 24" aria-hidden="true">
      {kind === "heart" ? (
        <path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 4.6-7 9-7 9z" />
      ) : null}
      {kind === "comment" ? (
        <path d="M6 6h12v8H9l-3 3z" />
      ) : null}
      {kind === "bookmark" ? <path d="M7 4h10v16l-5-3-5 3z" /> : null}
      {kind === "next" ? (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M11 8l5 4-5 4" />
        </>
      ) : null}
    </svg>
  );
}

function FramelineMark({ className = "pv-pixel-cover__mark" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 400 400" aria-hidden="true">
      <rect width="400" height="400" rx="88" fill="#0c0c0c" />
      <path
        d="M94 211.232C94.2139 214.334 94.0928 218.658 94.0937 221.835L94.1035 242.01C94.1043 242.8 94.0992 243.602 94.0937 244.412H94V286.386C94 297.159 102.953 305.892 113.998 305.892H150.83C155.373 306.03 159.965 305.9 164.829 305.874C184.226 305.771 197.766 308.329 213.008 294.587C215.696 291.913 217.433 289.859 219.377 286.635C230.63 267.983 222.342 241.265 200.051 235.307C193.92 233.669 185.936 234.113 179.541 234.158L151.681 234.204C142.499 234.203 128.522 234.767 120.099 232.318C112.215 230.025 102.881 223.592 98.1617 217.015C97.4832 216.069 94.5542 211.506 94 211.232Z"
        fill="#fff"
      />
      <path
        d="M289.448 184.368C282.946 179.144 272.807 176.211 264.374 177.049C264.316 177.06 264.258 177.071 264.198 177.082C250.171 178.24 239.064 187.004 236.306 200.7C235.034 207.016 235.47 213.333 235.501 219.737L235.515 253.177C235.521 260.671 236.057 272.636 234.417 279.522C231.901 290.09 222.584 301.717 212.114 305.872L237.21 305.829C238.984 305.836 240.82 305.859 242.674 305.875V305.892H285.706C296.751 305.892 305.704 297.159 305.704 286.386V244.284C305.701 241.455 305.658 238.53 305.63 235.487C305.561 227.801 305.821 220.357 305.142 212.593C304.216 202.026 297.779 191.063 289.448 184.368Z"
        fill="#fff"
      />
      <path
        d="M189.487 94C185.591 94.264 181.19 94.1552 177.227 94.1629L152.988 94.1048C150.639 94.1416 148.593 94.1769 146.509 94.3143H113.998C102.954 94.3143 94.0002 103.048 94 113.821V155.795H94.0684C94.0413 164.905 94.3915 174.149 94.2724 182.973C94.1156 194.606 98.8757 205.296 107.538 213.19C114.305 219.509 121.273 222.379 130.571 223.193C135.609 223.266 139.491 223.089 144.3 221.581C158.424 217.151 165.891 205.332 165.919 191.236C165.947 177.671 166.02 163.99 166.032 150.375L166.041 137.239C166.042 130.918 165.795 125.942 167.53 119.73C169.451 112.847 173.651 106.862 178.76 101.825C181.925 98.7052 185.72 96.3481 189.487 94Z"
        fill="#fff"
      />
      <path
        d="M242.969 94.3143V94.3324C240.309 94.3528 237.688 94.3847 235.329 94.3886L223.439 94.3581C221.416 94.3521 218.212 94.2877 216.261 94.4477C204.935 95.1366 194.342 100.148 186.775 108.396C179.593 116.309 176.654 124.905 177.401 135.426C178.069 144.836 181.23 151.666 188.499 158.004C198.098 166.373 207.98 165.627 219.94 165.6L250.778 165.412C262.307 165.33 275.149 164.575 285.723 169.716C295.542 174.368 299.525 179.191 306 187.736C305.639 184.382 305.822 177.868 305.825 174.338L305.834 155.795H306V113.821C306 103.048 297.046 94.3143 286.002 94.3143H242.969Z"
        fill="#fff"
      />
    </svg>
  );
}
