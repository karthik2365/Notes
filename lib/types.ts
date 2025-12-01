// /lib/types.ts

export type ImageAsset = {
  id: string;
  dataUrl: string;
  name: string;
};

// Define the content blocks
export type ContentBlock = {
  id: string;
  type: 'image' | 'code';
  assetId?: string; // Used for type 'image', refers to an ImageAsset id
  code?: string; // Used for type 'code'
  language?: string; // Used for type 'code'
  afterText?: string; // Text content after this block
};

export type Page = {
  id: string;
  title: string;
  content: string; // Main text content before any blocks
  blocks: ContentBlock[]; // Images and code blocks only
  images: ImageAsset[];
  lastEdited: number;
};