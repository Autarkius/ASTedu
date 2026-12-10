import type { Quiz } from "./types";

// Question bank for the morphology and syntax subject. Written from the
// lecture summaries. Everything is in English: prompts, options, feedback
// and model answers. Each essay keeps its model answer and its key points
// in separate fields so an outside grader can read them on their own.
export const nahwQuiz: Quiz = {
  "subject": "علم النحو والصرف",
  "cardTitle": "اختبار تدريبي على المنهج",
  "title": "Practice exam: Morphology and Syntax",
  "note": "Every question comes from the summaries of lectures 1-5 and the bonus material. True or false and multiple choice grade themselves as you answer; essays and tree diagrams reveal the model answer after you try.",
  "trueFalse": [
    {
      "prompt": "A morpheme is the smallest unit of meaning or grammatical function in a language.",
      "answer": true,
      "reason": "That is the definition of a morpheme word for word, lecture 1."
    },
    {
      "prompt": "Every bound morpheme in English is a suffix.",
      "answer": false,
      "reason": "There are prefixes as well, such as un- and re-, and both are bound."
    },
    {
      "prompt": "Inflectional morphemes change the grammatical category of the word.",
      "answer": false,
      "reason": "Inflection changes tense, number or agreement without changing the category. Changing the category is what derivation does."
    },
    {
      "prompt": "The word brunch is formed by blending.",
      "answer": true,
      "reason": "A blend of breakfast and lunch."
    },
    {
      "prompt": "Back-formation makes a new word by removing a supposed affix, as edit from editor.",
      "answer": true,
      "reason": "The same example the lecture gives."
    },
    {
      "prompt": "The English plural morpheme has three allomorphs, and the choice between them depends on the final sound of the stem.",
      "answer": true,
      "reason": "[s], [z] and [ɪz], chosen by the last sound of the stem."
    },
    {
      "prompt": "After a sibilant such as /s/ or /tʃ/, the plural ending is pronounced [z] with no extra vowel.",
      "answer": false,
      "reason": "After sibilants we pronounce [ɪz], adding a vowel to separate the two sounds."
    },
    {
      "prompt": "A trivalent verb takes a subject, a direct object and an indirect object.",
      "answer": true,
      "reason": "Like give: I gave Mary a book."
    },
    {
      "prompt": "Turning an active sentence into the passive is a morphosyntactic operation that keeps the core meaning.",
      "answer": true,
      "reason": "It changes the perspective, not the meaning."
    },
    {
      "prompt": "In a phrase, the head word determines the phrase's core properties.",
      "answer": true,
      "reason": "The NP is built around the noun and the VP around the verb."
    },
    {
      "prompt": "An expletive construction uses there or it as a placeholder, as in It is raining.",
      "answer": true,
      "reason": "That is the expletive entry in the word order list, lecture 1."
    },
    {
      "prompt": "A compound-complex sentence contains exactly one independent clause.",
      "answer": false,
      "reason": "A compound-complex sentence has at least two independent clauses plus one or more dependent clauses."
    }
  ],
  "choices": [
    {
      "prompt": "The word toothbrush is formed by which process?",
      "options": [
        "compounding",
        "blending",
        "clipping",
        "back-formation"
      ],
      "answer": 0,
      "reason": "Two free morphemes joined together: tooth + brush."
    },
    {
      "prompt": "The word phone, shortened from telephone, is an example of:",
      "options": [
        "clipping",
        "blending",
        "conversion",
        "borrowing"
      ],
      "answer": 0,
      "reason": "Clipping is shortening a longer word."
    },
    {
      "prompt": "The -ed in waited is pronounced:",
      "options": [
        "/t/",
        "/d/",
        "/ɪd/",
        "/əd/"
      ],
      "answer": 2,
      "reason": "After the alveolar stops /t/ or /d/ we pronounce [ɪd]."
    },
    {
      "prompt": "Which of these is a closed class?",
      "options": [
        "prepositions",
        "nouns",
        "verbs",
        "adjectives"
      ],
      "answer": 0,
      "reason": "The closed class includes determiners, pronouns, prepositions and conjunctions."
    },
    {
      "prompt": "In I gave Mary a book, Mary is the:",
      "options": [
        "direct object",
        "indirect object",
        "subject complement",
        "adjunct"
      ],
      "answer": 1,
      "reason": "A book is the direct object and Mary is the indirect object."
    },
    {
      "prompt": "The verb in It rains has how many arguments?",
      "options": [
        "zero",
        "one",
        "two",
        "three"
      ],
      "answer": 0,
      "reason": "Avalent: the it is a meaningless placeholder, so there are no arguments."
    },
    {
      "prompt": "Which suffix is inflectional?",
      "options": [
        "-s in cats",
        "-ness in happiness",
        "-ly in quickly",
        "un- in unhappy"
      ],
      "answer": 0,
      "reason": "The plural is inflection; the rest are derivation."
    },
    {
      "prompt": "The rule NP → (Det) (Adj) N (PP) tells us that:",
      "options": [
        "every NP must have all four parts",
        "the parts in brackets are optional",
        "the order of the parts is free",
        "a PP can replace the head noun"
      ],
      "answer": 1,
      "reason": "Brackets mean the part is optional."
    },
    {
      "prompt": "Yesterday, I saw him is an example of:",
      "options": [
        "inversion",
        "fronting",
        "expletive order",
        "canonical order"
      ],
      "answer": 1,
      "reason": "An element was moved to the front for emphasis."
    },
    {
      "prompt": "Which sentence is complex?",
      "options": [
        "She walked to the store.",
        "She walked to the store and she bought groceries.",
        "Although she was tired, she walked to the store.",
        "Although she was tired, she walked to the store, and she bought groceries."
      ],
      "answer": 2,
      "reason": "Complex means one independent clause plus at least one dependent clause. The last one is compound-complex."
    }
  ],
  "essays": [
    {
      "prompt": "Define morphology and morpheme, then distinguish free from bound morphemes and inflectional from derivational morphemes, with two examples of each.",
      "model": "Morphology: the branch that studies word structure, how words are built and how they break down into smaller units. Morpheme: the smallest grammatical unit that carries a meaning or a function.\nFree: stands alone as a word (book, run). Bound: must attach to a free morpheme (prefixes such as un-, suffixes such as -ness).\nInflectional: changes tense, number or agreement without changing the category (-s in cats, -ed in walked). Derivational: changes the meaning or the category (-ness in happiness, -ly in quickly).",
      "keyPoints": [
        "Morphology studies word structure and word formation",
        "A morpheme is the smallest unit of meaning or grammatical function",
        "Free morphemes stand alone; bound morphemes must attach to a free morpheme",
        "Inflectional morphemes change tense, number or agreement without changing the category",
        "Derivational morphemes change the meaning or the grammatical category"
      ]
    },
    {
      "prompt": "List the word-formation processes with one example of each.",
      "model": "affixation (un-happy), compounding (toothbrush), conversion (google, the noun, to google, the verb), reduplication (bye-bye), blending (brunch), clipping (phone), acronyms and initialisms (NATO, USA), back-formation (edit from editor), borrowing (piano).",
      "keyPoints": [
        "affixation",
        "compounding",
        "conversion",
        "reduplication",
        "blending",
        "clipping",
        "acronyms and initialisms",
        "back-formation",
        "borrowing"
      ]
    },
    {
      "prompt": "Explain the three allomorphs of the English plural and the rule for each, then do the same for the past tense -ed.",
      "model": "Plural: [s] after voiceless sounds that are not sibilants (cats), [z] after voiced sounds or any vowel (ways), [ɪz] after sibilants (buses) because the two sounds would not be distinguishable, so a vowel is inserted between them.\nPast: [t] after voiceless sounds except /t/ (packed), [d] after voiced sounds except /d/ (cleaned), [ɪd] after /t/ or /d/ (waited).",
      "keyPoints": [
        "Plural [s] after voiceless non-sibilants",
        "Plural [z] after voiced sounds and vowels",
        "Plural [ɪz] after sibilants",
        "Past [t] after voiceless sounds except /t/",
        "Past [d] after voiced sounds except /d/",
        "Past [ɪd] after /t/ or /d/"
      ]
    },
    {
      "prompt": "Explain valency and its four types with examples, then distinguish morpholexical from morphosyntactic operations.",
      "model": "Valency: the number of arguments a verb requires. avalent (it rains), monovalent (John slept), divalent (John ate an apple), trivalent (John gave Mary a book).\nMorpholexical changes the meaning (resultative: The chef sliced the onion thin). Morphosyntactic changes the arrangement only (passive, dative shift).",
      "keyPoints": [
        "Valency is the number of arguments a verb requires",
        "avalent, monovalent, divalent and trivalent with one example each",
        "Morpholexical operations change the meaning",
        "Morphosyntactic operations change the arrangement only"
      ]
    },
    {
      "prompt": "Distinguish open and closed word classes, then describe one open class by its morphology, syntax and semantics.",
      "model": "Open: takes in new words (nouns, verbs, adjectives, adverbs). Closed: a small, almost fixed set (determiners, pronouns, prepositions, conjunctions).\nExample, the noun: morphology takes the plural (-s), syntax takes a determiner and is modified by an adjective, semantics names a person, thing or place.",
      "keyPoints": [
        "Open classes accept new words; closed classes are small and almost fixed",
        "The four open classes and the four closed classes",
        "The noun takes the plural -s (morphology)",
        "The noun takes a determiner and an adjective (syntax)",
        "The noun names a person, thing or place (semantics)"
      ]
    },
    {
      "prompt": "State the phrase structure rules for NP, PP, VP and S, and explain what a phrase structure rule tells us.",
      "model": "NP → (Det) (Adj) N (PP), PP → P NP, VP → V (NP) (PP) (Adv), S → NP VP.\nThe rule tells us which smaller categories build the larger one, and in what order.",
      "keyPoints": [
        "NP → (Det) (Adj) N (PP)",
        "PP → P NP",
        "VP → V (NP) (PP) (Adv)",
        "S → NP VP",
        "A rule states which smaller categories build the larger one and in what order"
      ]
    },
    {
      "prompt": "Explain coordination and embedding, with an example of a CP and an InfP.",
      "model": "Coordination joins two elements of the same category (S Conj S, NP Conj NP). Embedding puts a sentence inside a sentence.\nCP → C S, as in I think that she left. InfP as in Alphons persuaded his dog to buy some beer.",
      "keyPoints": [
        "Coordination joins two elements of the same category",
        "Embedding puts a sentence inside a sentence",
        "CP → C S with an example",
        "InfP with an example"
      ]
    }
  ],
  "trees": [
    {
      "sentence": "Birds fly.",
      "model": "S → NP (N: Birds) + VP (V: fly). The verb is intransitive; there is no object."
    },
    {
      "sentence": "The little boy chases his dog.",
      "model": "S → NP (Det: The, Adj: little, N: boy) + VP (V: chases, NP (Det: his, N: dog))."
    },
    {
      "sentence": "She reads some books.",
      "model": "S → NP (Pron: She) + VP (V: reads, NP (Det: some, N: books))."
    },
    {
      "sentence": "The blue book on the table is mine.",
      "model": "S → NP (NP (Det: the, Adj: blue, N: book) + PP (P: on, NP (Det: the, N: table))) + VP (V: is, NP/Pron: mine)."
    },
    {
      "sentence": "The extremely angry man left quickly.",
      "model": "S → NP (Det: the, AdjP (Adv: extremely, Adj: angry), N: man) + VP (V: left, AdvP (Adv: quickly))."
    },
    {
      "sentence": "She sang and he played.",
      "model": "S → S (NP: She, VP: sang) + Conj: and + S (NP: he, VP: played)."
    },
    {
      "sentence": "I think that she left.",
      "model": "S → NP (Pron: I) + VP (V: think, CP (C: that, S (NP: she, VP: left)))."
    },
    {
      "sentence": "Alphons asked his dog for a beer.",
      "model": "S → NP (N: Alphons) + VP (V: asked, NP (Det: his, N: dog), PP (P: for, NP (Det: a, N: beer)))."
    }
  ]
};
