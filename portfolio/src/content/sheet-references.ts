/**
 * SITES PARA TEMPLATES/POSTS [FONTES]
 * https://app.notion.com/p/4280f86a172080c887b0e6a06dc46309
 *
 * The 2x photos sent in chat are the fixed original templates. Do not replace them.
 * Photos on this sheet are style examples only. They are not final artwork.
 * A later print is placed on the template that is named, in that template's style.
 * Every export is the Instagram feed size, 1080×1350.
 * After a template, post, or preview is done, serve it on the local dev server.
 * When a post is confirmed ready, export the 1080×1350 PNG for the user to keep.
 * Do not export a post before that confirmation.
 * A print is cropped and framed in the template that reads best. Every detail stays.
 * The link on a print is the site listed in this sheet. A font page or other
 * subpage still points at that site, not at the subpage.
 * The only image change allowed is an upscale so the type is easier to read.
 *
 * `sheetReferences` is the link list on the page. It stays in full.
 * `sheetExampleSources` are the links written inside the example images.
 */
export type SheetReference = {
  id: string;
  name: string;
  url: string;
};

export const sheetReferences: SheetReference[] = [
  { id: "72pt", name: "72pt", url: "https://72pt.app/pt-br" },
  { id: "vibrant", name: "Vibrant", url: "https://vibrant.design/" },
  { id: "graphicalui", name: "Graphical UI", url: "https://www.graphicalui.com/" },
  { id: "recent", name: "Recent", url: "https://recent.design/" },
];

export function sheetReferenceCaption(): string {
  return [...sheetReferences, ...sheetExampleSources]
    .map((ref) => `${ref.name} — ${ref.url}`)
    .join("\n");
}

export const sheetExampleSources: SheetReference[] = [
  { id: "sixtyfour", name: "Sixtyfour", url: "https://72pt.app/font/sixtyfour" },
  { id: "paperlogy", name: "Paperlogy", url: "https://72pt.app/font/paperlogy" },
  { id: "kept", name: "Kept", url: "https://www.keepitkept.xyz" },
  { id: "tidy", name: "Tidy", url: "https://tidydesign.co" },
  { id: "warp", name: "Warp", url: "https://www.warp.dev" },
  {
    id: "iphone-mockup",
    name: "iPhone mockup",
    url: "https://www.ls.graphics/assets/ar-mockups-iphone-18-pro-002",
  },
  {
    id: "folded-shirt",
    name: "Folded shirt",
    url: "https://pixelbuddha.net/mockups/13928-folded-denim-shirt-mockup",
  },
];
