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
