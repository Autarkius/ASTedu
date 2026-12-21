import type { FinalEssay, FinalTrueFalse } from "./types";

// Last year's real paper for علم النحو والصرف, transcribed from the two
// photographed pages exactly as printed: same order, same numbering, same
// wording. The statements keep the stray asterisks the original carries.
// The answers and the reasons come from the five lecture files.

export const nahwFinalSubject = "علم النحو والصرف";

export const nahwFinalMeta = {
  program: "الاختبار النهائي لبرنامج الليسانس العام الجامعي ٢٠٢٥/٢٠٢٦م",
  course: "علم الصرف والنحو",
  department: "اللغة الإنجليزية وآدابها",
  level: "الثالثة",
  date: "٢٠٢٥/١٢/٢٨",
  duration: "ساعتان",
  pages: "صفحتان",
  marks: "٧٠",
};

export const nahwFinalTrueFalse: FinalTrueFalse[] = [
  {
    n: 1,
    statement:
      "Syntax is the study of the rules, principles, and processes that govern sentence structure.",
    answer: true,
    why: "That is the definition syntax opens lecture 3 with: the part of linguistics that studies sentence structure.",
  },
  {
    n: 2,
    statement: "Morphology is the study of the internal structure of words.",
    answer: true,
    why: "Lecture 1: morphology studies word structure and word formation, how a word is built and how it breaks into smaller units.",
  },
  {
    n: 3,
    statement:
      "A morpheme is the smallest unit of meaning or grammatical function.",
    answer: true,
    why: "The standard definition, and the one lecture 1 uses: the smallest grammatical unit of meaning or function.",
  },
  {
    n: 4,
    statement:
      "All morphemes in English can stand alone as independent words.",
    answer: false,
    why: "Only free morphemes can. Bound morphemes such as un-, -ness or the plural -s never stand alone; they must attach to a free morpheme.",
  },
  {
    n: 5,
    statement:
      'A noun phrase (NP) can consist of just a noun or pronoun (e.g., "Miriam," "dogs"). Determiners are optional.',
    answer: true,
    why: "The rule is NP → Det (Adj) N, with the determiner and the adjective in brackets, so both are optional: a bare noun or a pronoun is a full NP.",
  },
  {
    n: 6,
    statement:
      "An independent clause expresses a complete thought and can stand alone as a sentence.",
    answer: true,
    why: "That is what makes it independent: it carries its own subject and verb and can stand as a sentence on its own.",
  },
  {
    n: 7,
    statement:
      'Intransitive verbs like "sleep" do not take a direct object.',
    answer: true,
    why: "Valency in lecture 3: sleep takes one complement, the subject, so there is no object after it.",
  },
  {
    n: 8,
    statement:
      'A VP can be as simple as a single verb, as in the pattern "Birds fly."',
    answer: true,
    why: "The rule list has VP → V on its own (left, arrived). A VP needs a verb and nothing else.",
  },
  {
    n: 9,
    statement:
      "A Prepositional Phrase consists of a preposition head and an optional Noun Phrase object.",
    answer: false,
    why: "The NP object is not optional: the rule is PP → P NP with no brackets around the NP. A preposition without its NP (on, with) is not a prepositional phrase.",
  },
  {
    n: 10,
    statement:
      "The fundamental phrase structure rule for a sentence is S → NP VP.",
    answer: true,
    why: "Every tree in lecture 5 starts from S branching into an NP and a VP.",
  },
  {
    n: 11,
    statement:
      'Free morphemes like "book" or "run" can stand alone as independent words.',
    answer: true,
    why: "That is the test for a free morpheme: it is a word on its own, with nothing attached.",
  },
  {
    n: 12,
    statement:
      '"-ed" in "walked" is an inflectional morpheme. Derivational morphemes create new words, often of a different category (e.g., "quick" -> "quick**ly**").',
    answer: true,
    why: "The past -ed marks tense and leaves the word a verb, so it is inflectional. -ly on quick builds a new word of another category, an adverb, so it is derivational.",
  },
  {
    n: 13,
    statement:
      'Bound morphemes like "un-" cannot stand alone and must be attached to a free morpheme.',
    answer: true,
    why: "That is the definition of bound: a prefix or a suffix that only exists attached to a free morpheme.",
  },
  {
    n: 14,
    statement:
      'Compounding joins free morphemes, e.g., "tooth" + "brush" = "toothbrush."',
    answer: true,
    why: "Compounding in lecture 1 joins two free morphemes into a new word, and both parts can stand alone.",
  },
  {
    n: 15,
    statement: '"Brunch" is a blend of "breakfast" and "lunch."',
    answer: true,
    why: "Blending takes parts of two words and fuses them, which is exactly the example lecture 1 gives for blending.",
  },
  {
    n: 16,
    statement:
      '"NASA" is an **acronym** because it is pronounced as a single word.',
    answer: true,
    why: "Acronyms are read as words (NASA, NATO); initialisms are read letter by letter (USA, FBI).",
  },
  {
    n: 17,
    statement:
      'Initialisms, like "FBI," are pronounced letter-by-letter.',
    answer: true,
    why: "F-B-I is said as three letters, so it is an initialism, not an acronym.",
  },
  {
    n: 18,
    statement:
      'Back-formation creates a new word by removing a supposed affix, e.g., "editor" -> "edit."',
    answer: true,
    why: "The lecture's own examples: edit from editor, burgle from burglar. The shorter word is created by taking an affix off the longer one.",
  },
  {
    n: 19,
    statement:
      "The pronunciation of the plural morpheme depends on the final sound of the noun: /s/ (cats), /z/ (dogs), or /\u026Az/ (buses).",
    answer: true,
    why: "Lecture 2: the three allomorphs of the plural are /s/ after a voiceless sound, /z/ after a voiced one, and /\u026Az/ after a sibilant.",
  },
  {
    n: 20,
    statement:
      'After /t/ or /d/, the "-ed" is pronounced as a separate syllable /\u026Ad/.',
    answer: true,
    why: "Lecture 2: /t/ and /d/ are already alveolar stops, so the past morpheme needs a vowel between them and itself: wanted, needed.",
  },
  {
    n: 21,
    statement:
      "The head of a phrase (e.g., the noun in an NP) determines the phrase's core properties.",
    answer: true,
    why: "Lecture 4: the head is the centre the other words group around, and it decides what kind of phrase it is and what it can contain.",
  },
  {
    n: 22,
    statement:
      'Derivational morphemes like "-ing" and "-ment" can change a verb into a noun, altering its syntactic category.',
    answer: true,
    why: "That is what derivational morphemes do: -ment on agree and -ing on understand both give a noun. (The same -ing is inflectional in the progressive is walking.)",
  },
  {
    n: 23,
    statement:
      "By definition, a compound-complex sentence contains multiple independent clauses and at least one dependent clause, which must be attached to (embedded within) an independent clause.",
    answer: true,
    why: "Compound gives the two or more independent clauses, complex gives the dependent one, and a dependent clause cannot stand alone, so it has to hang inside an independent clause.",
  },
  {
    n: 24,
    statement:
      "Derivational morphemes do not change the grammatical category of a word.",
    answer: false,
    why: "Changing the category is their main job: happy (adjective) becomes happiness (noun), quick (adjective) becomes quickly (adverb). It is the inflectional morphemes that leave the category alone.",
  },
  {
    n: 25,
    statement:
      "Inflectional morphemes express grammatical information such as tense and number.",
    answer: true,
    why: "Tense (-ed), number (-s), aspect (-ing) and agreement are exactly what inflection marks, without making a new word.",
  },
  {
    n: 26,
    statement:
      "The plural marker (-s) in English is an inflectional morpheme.",
    answer: true,
    why: "It marks number and leaves the word a noun, so it is inflectional. Its three allomorphs are in lecture 2.",
  },
  {
    n: 27,
    statement: "The suffix (-ness) is an inflectional morpheme.",
    answer: false,
    why: "-ness is derivational: it turns an adjective into a noun (happy → happiness) and changes the category, which inflection never does.",
  },
  {
    n: 28,
    statement:
      "Borrowing involves taking words from other languages into English.",
    answer: true,
    why: "Lecture 1 lists borrowing as a word-formation process with piano as the example, a word taken from Italian.",
  },
  {
    n: 29,
    statement:
      "All English plural nouns are pronounced with the same /s/ sound.",
    answer: false,
    why: "The plural has three allomorphs, /s/, /z/ and /\u026Az/, chosen by the final sound of the noun, and irregular plurals (children, mice) take none of them.",
  },
  {
    n: 30,
    statement:
      "The plural morpheme (-s) has three phonetic realizations in English.",
    answer: true,
    why: "/s/ in cats, /z/ in dogs, /\u026Az/ in buses: the three allomorphs of lecture 2.",
  },
  {
    n: 31,
    statement:
      "Articles, conjunctions, and prepositions are functional morphemes.",
    answer: true,
    why: "They belong to the closed classes, the function words, and they carry grammatical meaning rather than lexical content.",
  },
  {
    n: 32,
    statement:
      'The word "carelessness" contains three bound morphemes.',
    answer: false,
    why: "It has two: care is the free root, and only -less and -ness are bound. Count the morphemes, not the letters.",
  },
  {
    n: 33,
    statement:
      "Comparative (-er) and superlative (-est) markers are inflectional morphemes.",
    answer: true,
    why: "They mark degree on an adjective (quick, quicker, quickest) and keep it an adjective, so they are inflectional.",
  },
  {
    n: 34,
    statement: '"Flu" is formed through middle clipping.',
    answer: true,
    why: "Clipping shortens a word by cutting part of it off; flu keeps the middle of influenza (in-FLU-enza), which is middle clipping.",
  },
  {
    n: 35,
    statement: "A noun phrase must always contain an adjective.",
    answer: false,
    why: "The adjective is optional in NP → Det (Adj) N. The nice teacher has one, the teacher does not, and both are full NPs.",
  },
];

export const nahwFinalEssays: FinalEssay[] = [
  {
    n: 1,
    lead: "Explain syntactic ambiguity and analyze the ambiguity in the following sentence. Provide two distinct syntactic interpretations of the sentence and explain how the structure leads to different meanings.",
    quote: "The nice teacher saw the brilliant student with the telescope.",
    keyPoints: [
      "Define ambiguity, then syntactic ambiguity: one string of words, more than one possible structure",
      "Name where the PP with the telescope can attach: inside the object NP, or as a separate part of the VP",
      "Give the rules for each reading (NP → Det Adj N PP versus VP → V NP PP)",
      "Say what each structure means: the student has the telescope, or the teacher used it",
      "Close by saying the words are identical, so the difference is purely structural",
    ],
    model:
      "Ambiguity means that one expression has more than one possible interpretation. It is syntactic (structural) ambiguity when the same words in the same order can be grouped into two different phrase structures, so the difference in meaning comes from the structure alone and not from any word having two meanings.\nIn The nice teacher saw the brilliant student with the telescope, the prepositional phrase with the telescope can attach in two places.\nReading 1: the PP sits inside the object NP.\nS → NP VP · VP → V NP · NP → Det Adj N PP · PP → P NP\nThe nice teacher saw [the brilliant student [with the telescope]].\nHere the PP modifies the noun student, so the student is the one with the telescope: the teacher saw a student who had a telescope.\nReading 2: the PP sits outside the object NP, as a separate part of the VP.\nS → NP VP · VP → V NP PP · PP → P NP\nThe nice teacher [[saw [the brilliant student]] [with the telescope]].\nHere the PP modifies the verb saw, so the telescope is the instrument: the teacher used a telescope to see the student.\nThe two readings use exactly the same words, so the meaning changes only because the PP hangs from a different node: from the noun in the first reading, from the verb in the second. This is the same case as I saw a man with a telescope in lecture 4, where world knowledge usually pushes you towards one reading, but the syntax alone keeps both open.",
  },
  {
    n: 2,
    lead: "Analyze the following ungrammatical sentences and identify the specific **morpho-syntactic** rule that is violated in each:",
    items: ['a) *"The boys runs fast".', 'b) *"She cans speak French."'],
    keyPoints: [
      "Name the rule for each sentence, not just the mistake",
      "a) subject-verb agreement: a plural subject takes the plural verb form, and the -s marks third person singular present",
      "b) modals take no inflection: can never carries -s, and it is followed by a bare infinitive",
      "Give the corrected sentence for each",
      "Say which morpheme is the culprit: the inflectional -s in both cases",
    ],
    model:
      "a) *The boys runs fast.\nThe rule violated is subject-verb agreement, the agreement rule of syntax: the verb must agree with its subject in person and number.\nThe boys is a plural noun phrase, so the present-tense verb has to be the plural form run. The -s on runs is the inflectional morpheme that marks third person singular present, and it cannot appear with a plural subject. The same rule is what makes He wants this book right and *He want this book wrong.\nCorrected: The boys run fast.\n\nb) *She cans speak French.\nThe rule violated is the morpho-syntactic behaviour of modal auxiliaries: modals in English are invariable. They take no inflectional endings at all, no -s for third person singular and no tense marking, and they are followed by a bare infinitive.\nAdding the inflectional -s to can produces cans, which is not a modal form at all; cans exists only as the plural noun. The complement is also part of the rule: speak, not to speak and not speaks.\nCorrected: She can speak French.",
  },
  {
    n: 3,
    lead: "Analyze the following words morphologically by identifying all morphemes in each word, classifying their types (root, prefix, suffix; derivational or inflectional), and explaining their functions where necessary:",
    words: [
      "disagreement",
      "unhappiness",
      "rewritten",
      "internationalization",
      "misunderstanding",
    ],
    keyPoints: [
      "Split every word into its morphemes and label each one root, prefix or suffix",
      "Say for each affix whether it is derivational or inflectional",
      "Give the function of each derivational affix (negation, category change, repetition, and so on)",
      "Keep the free root free: care, happy, write, nation, understand",
      "State the word class that comes out of each word",
    ],
    model:
      "disagreement = dis- + agree + -ment\ndis- : prefix, bound, derivational, negation or opposition.\nagree : free root, a verb.\n-ment : suffix, bound, derivational, turns the verb into an abstract noun.\nResult: a noun meaning the fact of not agreeing.\n\nunhappiness = un- + happy + -ness\nun- : prefix, bound, derivational, negation.\nhappy : free root, an adjective.\n-ness : suffix, bound, derivational, turns the adjective into a noun.\nResult: a noun meaning the state of not being happy.\n\nrewritten = re- + write + -en\nre- : prefix, bound, derivational, repetition, again.\nwrite : free root, a verb. In written the root shows up as writ-.\n-en : suffix, bound, inflectional, marks the past participle; it is realised as -ten in this irregular form.\nResult: the past participle of rewrite, meaning written again.\n\ninternationalization = inter- + nation + -al + -ize + -ation\ninter- : prefix, bound, derivational, between.\nnation : free root, a noun.\n-al : suffix, bound, derivational, noun to adjective (national).\n-ize : suffix, bound, derivational, adjective to verb (nationalize).\n-ation : suffix, bound, derivational, verb to noun (nationalization).\nResult: a noun naming the process of making something international. Note the chain: each derivational affix changes the category once.\n\nmisunderstanding = mis- + understand + -ing\nmis- : prefix, bound, derivational, wrongly.\nunderstand : free root, a verb (itself built from under + stand).\n-ing : suffix, bound, derivational here, because it turns the verb into a noun.\nResult: a noun meaning a failure to understand. Watch the same -ing: it is inflectional in the progressive is understanding, and derivational in a misunderstanding.",
  },
];
