import type { CaseStudy } from "../types";

const base = "/work/cases/brumby";

export const brumby: CaseStudy = {
  slug: "brumby",
  title: "Brumby",
  cardTitle: "Launch site for an autonomous aircraft",
  client: "Brumby",
  surfaceLine:
    "The new brumby.com for the seed round and BRM01: an autonomous mustering aircraft and its trailer dock, explained in one scroll.",
  subtitle:
    "A website that shows graziers what the aircraft does, how the app runs it, and how the dock lives on the farm, built in code in two weeks.",
  displayTitle: "Precision grazing, on autopilot.",
  metaLabel: "Agtech",
  year: "2026",
  team: "Brumby",
  roleTitle: "Design and build",
  tags: ["Agtech", "Launch website", "Seed announcement"],
  skillsProven: ["Marketing site", "Scroll storytelling", "3D on the web"],
  role: {
    owned: [
      "Site structure, copy edit, and every section's design",
      "The hero video player and the pinned How it works story",
      "The dock story: photo to 3D, keyed to scroll",
      "Build, performance, and the no-WebGL fallback",
    ],
    notOwned: [
      "The brand guide (Happy Pizza Studio)",
      "Photography, film, and the 3D models",
      "The aircraft, the dock, and the app",
    ],
  },
  decisions: [],
  collaborators: [],
  links: [],
  sections: [
    {
      id: "did",
      title: "What we did",
      body: [
        "Brumby flies an autonomous aircraft out of a dock that parks on the farm. Graziers run it from their phone for mustering, head counts, and water and fence checks. The seed round and BRM01 were about to be announced, and the old site still described a drone.",
        "In two weeks we designed and built the new brumby.com in code, from the Figma file, the brand guide, and the team's key messages. The site goes hero, three jobs, how it works, the system, FAQ, and contact.",
      ],
      visualsLayout: "full",
      visuals: [
        {
          id: "capabilities",
          label: "Three jobs",
          caption: "Five jobs merged into three, one line each under a photo.",
          variant: "shot",
          src: `${base}/capabilities.webp`,
          alt: "Brumby site section reading Your property, in your pocket, with the aircraft in flight",
        },
      ],
    },
    {
      id: "outcomes",
      title: "Outcomes",
      body: [
        "One page, nine sections, and a privacy policy. The hero plays the team's 2:10 farm film behind a custom player: play, scrub, mute, full screen.",
        "How it works pins while the visitor scrolls through four steps on a phone: map your country, schedule the job, watch it fly, read the report. The dock story starts as a photo and hands over to the 3D dock, which opens, launches BRM01, and takes it home as the page moves.",
        "The 3D models went from 11 MB to 1.2 MB. Without WebGL, with reduced motion, or without JavaScript, the same markup lays out as plain sections with still renders, so nothing depends on 3D. Enquiries still land in the existing support inbox.",
      ],
    },
    {
      id: "how",
      title: "How it works",
      body: [
        "The phone stays in the middle and the steps change around it. A progress rail on the left shows where the visitor is, and the last step plays a short report video.",
      ],
      visualsLayout: "full",
      visuals: [
        {
          id: "how",
          label: "How it works",
          caption: "Four steps on one phone, pinned while the page scrolls.",
          variant: "shot",
          src: `${base}/how.webp`,
          alt: "How it works section with a phone showing paddock boundaries on a satellite map",
        },
      ],
    },
    {
      id: "system",
      title: "The system",
      body: [
        "BRM01 takes off like a drone and flies on its wings for hours. The dock tows in behind a ute, opens on command, and charges between flights. The page gives each half its numbers, then lets the dock tell its own story.",
      ],
      visualsLayout: "duo",
      visuals: [
        {
          id: "system",
          label: "Meet BRM01",
          caption: "The key numbers, then the real dock from above.",
          variant: "shot",
          src: `${base}/system.webp`,
          alt: "Meet BRM01 section with specs and an aerial photo of the aircraft inside its dock",
        },
        {
          id: "dock-3d",
          label: "The dock in 3D",
          caption: "The 3D dock, keyed to scroll, with the four stages under it.",
          variant: "shot",
          src: `${base}/dock-3d.webp`,
          alt: "3D render of the Brumby trailer dock with four stages: lives on the farm, opens on command, takes off, flies",
        },
      ],
    },
  ],
  cover: {
    src: `${base}/reel-poster.webp`,
    video: `${base}/reel.mp4`,
    alt: "Brumby highlights: the hero, BRM01 in flight, mustering, the app, and the dock",
  },
  logos: [{ src: "/work/logos/brumby.svg", alt: "Brumby" }],
  gallery: [
    {
      id: "dock-motion",
      layout: "video",
      items: [
        {
          id: "dock-video",
          label: "The dock",
          caption: "The dock opens and BRM01 lifts off. The fallback when 3D is off.",
          variant: "video",
          src: `${base}/dock.mp4`,
          poster: `${base}/dock-poster.webp`,
          alt: "Brumby dock opening and the BRM01 aircraft lifting off",
        },
      ],
    },
  ],
  published: true,
  order: -1,
};
