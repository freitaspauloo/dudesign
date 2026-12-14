export type HomeTimelineEntry = {
  year: string;
  company: string;
  role: string;
  href?: string;
  preview?: { src?: string; alt: string; fit?: "cover" | "contain"; bonsai?: boolean };
};

export type HomeFeaturedProject = {
  title: string;
  client: string;
  href: string;
  /** One public number for the client: funding for startups, revenue for the big ones. Sourced, never estimated. */
  stat?: string;
  logos?: { src: string; alt: string; mark?: boolean; badge?: boolean }[];
  image: {
    src: string;
    alt: string;
    fit?: "cover" | "contain";
    video?: string;
    bonsai?: boolean;
  };
};

/** Homepage hero, client/project milestones (employment detail lives on /resume). */
export const homeTimeline: HomeTimelineEntry[] = [
  {
    year: "2026",
    company: "Brumby",
    role: "Launch site for an autonomous aircraft",
    href: "/work/brumby",
    preview: {
      src: "/work/cases/brumby/cover.webp",
      alt: "Brumby homepage hero over aerial footage of cattle",
    },
  },
  {
    year: "2026",
    company: "Alpic",
    role: "Agent experiment flow",
    href: "/work/alpic",
    preview: {
      src: "/work/cases/alpic/cover.webp",
      alt: "Pixel mountain with the line Your next user might not be human",
      fit: "contain",
    },
  },
  {
    year: "2026",
    company: "Conifer",
    role: "Workspace for coding agents",
    href: "/work/conifer",
    preview: {
      alt: "Pixel bonsai",
      bonsai: true,
    },
  },
  {
    year: "2025",
    company: "Aligned AI",
    role: "Personal AI workspace",
    href: "/work/aligned-ai",
    preview: {
      src: "/work/cases/aligned-ai/desktop-1.png",
      alt: "Aligned AI desktop workspace overview",
      fit: "contain",
    },
  },
  {
    year: "2024",
    company: "Afeela",
    role: "EV personalization platform",
    href: "/work/afeela",
    preview: {
      src: "/work/cases/afeela/01.webp",
      alt: "Afeela Model 1 configurator",
    },
  },
  {
    year: "2024",
    company: "3M Films",
    role: "Showroom 3D software",
    href: "/work/3m-films",
    preview: {
      src: "/work/cases/3m-films/01.webp",
      alt: "3M Zeno kiosk, 3D wrap visualizer",
    },
  },
  {
    year: "2024",
    company: "Ford",
    role: "OEM-aftermarket program",
    href: "/work/ford",
    preview: {
      src: "/work/cases/ford/01.webp",
      alt: "Ford wrap configurator on a laptop",
    },
  },
];

/** Featured grid on the Paper homepage frame (15H-0). */
export const homeFeaturedProjects: HomeFeaturedProject[] = [
  {
    title: "Launch site for an autonomous aircraft",
    client: "Brumby",
    href: "/work/brumby",
    stat: "$11M raised · YC W26",
    logos: [{ src: "/work/logos/brumby.svg", alt: "Brumby", mark: true }],
    image: {
      src: "/work/cases/brumby/reel-poster.webp",
      alt: "Brumby highlights: the hero, BRM01 in flight, mustering, the app, and the dock",
      video: "/work/cases/brumby/reel.mp4",
    },
  },
  {
    title: "Agent experiment flow",
    client: "Alpic",
    href: "/work/alpic",
    stat: "$6M pre-seed · Partech",
    logos: [{ src: "/work/logos/alpic.svg", alt: "Alpic", mark: true }],
    image: {
      src: "/work/cases/alpic/cover.webp",
      alt: "Pixel mountain with the line Your next user might not be human",
      fit: "contain",
      video: "/work/cases/alpic/cover-3.mp4",
    },
  },
  {
    title: "Workspace for coding agents",
    client: "Conifer",
    href: "/work/conifer",
    stat: "YC S26 · Gradient · OpenAI angels",
    logos: [
      { src: "/work/logos/conifer-mark.png", alt: "Conifer", mark: true },
      { src: "/work/logos/yc.png", alt: "Y Combinator", mark: true },
    ],
    image: {
      src: "/work/cases/conifer/reel-poster.webp",
      video: "/work/cases/conifer/reel.mp4",
      alt: "Conifer highlights: the bonsai loader, a chat answered, the review benchmark, and subscription handoff",
    },
  },
  {
    title: "Personal AI workspace",
    client: "Aligned AI",
    href: "/work/aligned-ai",
    logos: [{ src: "/work/logos/aligned-mark.svg", alt: "Aligned AI", mark: true }],
    image: {
      src: "/work/cases/aligned-ai/desktop-1.png",
      alt: "Aligned AI desktop workspace overview with sidebar and Good morning Paulo",
      fit: "contain",
    },
  },
  {
    title: "EV personalization platform",
    client: "Afeela",
    href: "/work/afeela",
    stat: "¥10B Sony × Honda venture",
    logos: [
      { src: "/work/logos/sony.svg", alt: "Sony" },
      { src: "/work/logos/honda.svg", alt: "Honda", mark: true },
    ],
    image: {
      src: "/work/cases/afeela/01.webp",
      alt: "Afeela Model 1 configurator, paint, personalize, and live vehicle preview",
    },
  },
  {
    title: "Showroom 3D software",
    client: "Films",
    href: "/work/3m-films",
    stat: "$24.9B in 2025 sales",
    logos: [{ src: "/work/logos/3m.svg", alt: "3M" }],
    image: {
      src: "/work/cases/3m-films/01.webp",
      alt: "3M Zeno kiosk, 3D wrap visualizer on shop-floor hardware",
    },
  },
  {
    title: "OEM-aftermarket program",
    client: "Ford",
    href: "/work/ford",
    stat: "$187B in 2025 revenue",
    logos: [{ src: "/work/logos/ford.svg", alt: "Ford", badge: true }],
    image: {
      src: "/work/cases/ford/01.webp",
      alt: "Ford wrap configurator on a laptop, Bronco with real-time film and color selection",
    },
  },
];

export type HomeFact = { label: string; text: string; figure?: string };

/**
 * The strip under the hero. Figures are public: Ford ($187.3B) and 3M ($24.9B)
 * full-year 2025 revenue, from their Q4 2025 results. Raised: Brumby $11M (from the team),
 * Alpic $6M pre-seed (Partech, Sept 2025). Conifer's amount is not public.
 */
export const homeFacts: HomeFact[] = [
  {
    label: "What we do",
    text: "Products, websites, and brands for AI startups, designed and built in code. From sprint to launch.",
  },
  {
    label: "Previously",
    text: "Led design at XIX3D: 3D retail and configurator software for Ford, 3M, and Sony + Honda.",
  },
  {
    label: "Client scale",
    figure: "$212B",
    text: "Combined 2025 revenue of Ford and 3M",
  },
  {
    label: "Clients raised",
    figure: "$17M+",
    text: "Brumby ($11M) and Alpic ($6M), with Conifer backed by YC and Gradient",
  },
];
