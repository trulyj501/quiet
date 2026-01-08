
export enum AppStep {
  EMPTYING = 'EMPTYING',
  STAYING = 'STAYING',
  CONNECTING = 'CONNECTING',
  AFTERGLOW = 'AFTERGLOW'
}

export interface Thought {
  id: string;
  text: string;
}

export interface Reflection {
  id: string;
  thought: string;
  verse: string;
  note: string;
  timestamp: number;
}

export interface VerseData {
  text: string;
  reference: string;
}
