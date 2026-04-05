export interface InputAsset {
  id: string;
  source: "camera" | "upload";
  mimeType: string;
  fileName?: string;
  width: number;
  height: number;
  sizeBytes: number;
  hash: string;
  dataUrl?: string;
  createdAt: string;
}
