export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
  isError?: boolean;
}

export interface PDFState {
  file: File | null;
  numPages: number | null;
  base64: string | null;
}

export interface PDFDocumentProxy {
  numPages: number;
}