export type TrueFalseQuestion = {
  prompt: string;
  answer: boolean;
  reason: string;
};

export type ChoiceQuestion = {
  prompt: string;
  options: string[];
  answer: number;
  reason: string;
};

export type EssayQuestion = {
  prompt: string;
  model: string;
  // Short list of the points a good answer must hit, kept separate from the
  // full model answer so an outside grader can check against it directly.
  keyPoints?: string[];
};

// An essay question taken from the end of a chapter, kept with the chapter it
// came from so a pool of them can be shown grouped under its source.
export type PoolQuestion = EssayQuestion & {
  chapter: string;
};

export type TreeQuestion = {
  sentence: string;
  model: string;
};

export type Quiz = {
  subject: string;
  // Arabic label for the entry card on the subject page; the quiz itself is English.
  cardTitle?: string;
  title: string;
  note: string;
  trueFalse: TrueFalseQuestion[];
  choices: ChoiceQuestion[];
  essays?: EssayQuestion[];
  // End-of-chapter questions the student picks two or three of, instead of
  // the fixed essay list.
  essayPool?: PoolQuestion[];
  essayIntro?: string;
  trees?: TreeQuestion[];
};
