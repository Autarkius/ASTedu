// The two shapes the Latin exam uses: four options to pick from, and a
// statement to mark true or false. Nothing else belongs on that page.
export type LatinMcq = {
  prompt: string;
  options: string[];
  answer: number;
  reason: string;
};

export type LatinTf = {
  prompt: string;
  answer: boolean;
  reason: string;
};
