import type { HeaderData } from "@/types/site";

export const hasHeaderOverlay = (pathname: string, data: HeaderData) =>
  pathname === "/" || data.groups.some((group) => group.items.some((item) => item.href === pathname));
