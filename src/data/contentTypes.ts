export interface ContentLine {
  text: string;
  strong?: boolean;
}

export type TextBlocks = readonly (readonly ContentLine[])[];

export interface ImageItem {
  src: string;
  alt: string;
  title?: string;
  className?: string;
}
