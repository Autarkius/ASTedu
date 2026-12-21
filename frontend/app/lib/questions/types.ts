// The two shapes the Latin exam uses: four options to pick from, and a
// statement to mark true or false. Each one is filed under the topic of the
// exam scope it belongs to.
export type LatinMcq = {
  prompt: string;
  options: string[];
  answer: number;
  reason: string;
  topic: string;
};

export type LatinTf = {
  prompt: string;
  answer: boolean;
  reason: string;
  topic: string;
};
