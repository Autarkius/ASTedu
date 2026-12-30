// The three papers the doctor handed out, in the shapes they use: a numbered
// multiple choice question, a numbered true-or-false statement, and the open
// sections that cannot mark themselves and show their answers instead.
export type PaperMcq = {
  n: number;
  prompt: string;
  options: string[];
  answer: number;
  reason: string;
  note?: string;
};

export type PaperTf = {
  n: number;
  prompt: string;
  answer: boolean;
  reason: string;
  note?: string;
};

export type PaperOpenRow = { given: string; answer: string; note?: string };

export type PaperOpen = { title: string; hint?: string; rows: PaperOpenRow[] };

export type LatinPaper = {
  id: string;
  title: string;
  subtitle: string;
  mcq: PaperMcq[];
  tf: PaperTf[];
  open: PaperOpen[];
};
