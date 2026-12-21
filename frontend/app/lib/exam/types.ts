// The practice paper: an essay question with its model answer, and a tree
// question whose items each carry the sentence, the rules used and the
// drawing of the tree itself (inline SVG, so it scales to any screen).
export type ExamEssay = {
  prompt: string;
  keyPoints: string[];
  model: string;
};

export type ExamTree = {
  sentence: string;
  rules: string;
  svg: string;
};

// Last year's real paper: true/false statements with the answer and a short
// reason, and essay questions that carry their own quoted material (a
// sentence, lettered items, or a list of words) before the model answer.
export type FinalTrueFalse = {
  n: number;
  statement: string;
  answer: boolean;
  why: string;
};

export type FinalEssay = {
  n: number;
  lead: string;
  quote?: string;
  items?: string[];
  words?: string[];
  keyPoints: string[];
  model: string;
};

// The 70-question essay bank: the PDF's own section headings, each question
// with its prompt and the file's model answer.
export type AbsoluteQuestion = {
  n: number;
  prompt: string;
  model: string;
};

export type AbsoluteSection = {
  title: string;
  questions: AbsoluteQuestion[];
};
