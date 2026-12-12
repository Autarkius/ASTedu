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

// A form the student types: a case ending, a changed noun form, a verb form.
export type TypedItem = {
  prompt: string;
  answer: string;
  accept?: string[];
  reason?: string;
};

export type DrillSection = {
  title: string;
  note?: string;
  items: TypedItem[];
};

export type TreeQuestion = {
  sentence: string;
  model: string;
};

// A titled block of questions inside one quiz, for a paper that is made of
// separate parts: terms to define, a passage to comment on, short answers.
export type EssaySection = {
  eyebrow: string;
  title: string;
  intro?: string;
  items: EssayQuestion[];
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
  // The paper itself: a small set of questions the student answers a fixed
  // number of, shown above the practice pool with its own introduction.
  paper?: EssayQuestion[];
  paperIntro?: string;
  // End-of-chapter questions the student picks two or three of, instead of
  // the fixed essay list.
  essayPool?: PoolQuestion[];
  essayIntro?: string;
  // Titled question blocks, shown in the order they are given.
  sections?: EssaySection[];
  // Typed form drills: change the number, give the verb form, and so on.
  drills?: DrillSection[];
  trees?: TreeQuestion[];
};
