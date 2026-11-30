/**
 * Inspiration only. From the DUDESIGN Tasks sheet
 * "SITES PARA TEMPLATES/POSTS [FONTES]"
 * https://app.notion.com/p/4280f86a172080c887b0e6a06dc46309
 *
 * The 2x photos sent in chat are the fixed original templates.
 * Photos on this sheet are style examples, never final assets.
 * A later print is placed on the template that is named, in that style.
 * The links below stay. Output is always the Instagram feed size, 1080×1350.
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
