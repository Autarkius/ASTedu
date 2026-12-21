import type { ExamEssay, ExamTree } from "./types";

// Practice paper for علم النحو والصرف in the shape the doctor described:
// seven questions, six of them essays and the seventh the tree-diagram
// question. Everything here comes from the five lecture files; the
// sentences in the tree question are the ones used in the lectures.

export const nahwExamEssays: ExamEssay[] = [
  {
    prompt: "Define morphology and morpheme. Then classify morphemes: free and bound, inflectional and derivational, with two examples of each.",
    keyPoints: [
      "Morphology is the branch of linguistics that studies word structure and word formation",
      "A morpheme is the smallest grammatical unit of meaning or function",
      "Free morphemes stand alone (book, run); bound morphemes must attach (un-, -ness)",
      "Inflectional morphemes mark tense, number, aspect or agreement without changing the category",
      "Derivational morphemes create a new word and often change the category",
      "Morphology matters for understanding unfamiliar words",
    ],
    model: "Morphology is the branch of linguistics that studies the structure and formation of words: how a word is built and how it breaks down into smaller units.\nA morpheme is the smallest grammatical unit of meaning or function in a language.\nFree morphemes can stand alone as words: book, run, happy.\nBound morphemes cannot stand alone and must attach to a free morpheme. They are prefixes, attached at the beginning (un- in unhappy, re- in rewrite), or suffixes, attached at the end (-ness in happiness, -s in cats).\nInflectional morphemes modify tense, number, aspect or agreement and do not change the word's category: the plural -s in cats, the past -ed in walked, the progressive -ing in walking.\nDerivational morphemes build a new word and usually change the meaning or the category: -ness turns the adjective happy into the noun happiness, and -ly turns the adjective quick into the adverb quickly.\nThe point of all this is practical: morphology helps you work out the meaning of unfamiliar words and it is central to language learning.",
  },
  {
    prompt: "List the word-formation processes, with one example of each.",
    keyPoints: [
      "Affixation, compounding, conversion, reduplication",
      "Blending, clipping, acronyms and initialisms",
      "Back-formation and borrowing",
      "One example for each process",
    ],
    model: "Affixation: adding prefixes or suffixes to a root, as in unhappy or happiness.\nCompounding: joining two or more free morphemes into a new word, as in tooth + brush.\nConversion: changing the grammatical category without adding an affix, as in google (the noun) becoming to google (the verb).\nReduplication: repeating all or part of a word, as in bye-bye.\nBlending: combining parts of two words, as in brunch from breakfast + lunch.\nClipping: shortening a longer word by cutting part of it off, as in phone from telephone.\nAcronyms and initialisms: NATO, said as a word, and USA, said letter by letter.\nBack-formation: removing a supposed affix to make a new word, as in edit from editor or burgle from burglar.\nBorrowing: taking a word from another language, as in piano.",
  },
  {
    prompt: "Explain the three allomorphs of the English plural morpheme: the environment, the reason for each, and an example. Then do the same for the past-tense morpheme.",
    keyPoints: [
      "The plural morpheme has three allomorphs: [s], [z] and [ɪz]",
      "The choice depends on the final sound of the stem",
      "[s] after voiceless consonants other than sibilants: cats, books, cliffs",
      "[z] after voiced sounds and vowels: ways, fans",
      "[ɪz] after sibilants, with an epenthetic vowel: buses, judges",
      "The past tense works the same way: [t] walked, [d] played, [ɪd] waited",
    ],
    model: "The English plural morpheme has three allomorphs, [s], [z] and [ɪz], and which one is used depends on the final sound of the stem.\nRule 1, [s]: after any voiceless consonant except the sibilants, that is after p, t, k, f or θ. Examples: cats, books, cliffs. The logic is phonetic ease: the vocal folds are not vibrating for the stem's last sound, so the voiceless [s] keeps the transition smooth.\nRule 2, [z]: after a voiced consonant (b, d, g, v, ð, m, n, ŋ, l, r) or after any vowel. Examples: ways, fans. The vocal folds are already vibrating at the end of the stem, so the voicing simply continues into [z].\nRule 3, [ɪz]: after a sibilant, that is after s, z, ʃ, ʒ, tʃ or dʒ. Examples: buses, judges. These sounds are already hissing, so adding another [s] or [z] would be indistinguishable; an epenthetic vowel [ɪ] is inserted to separate the two sounds.\nThe past-tense morpheme -ed behaves the same way: [t] after a voiceless sound (walked, stopped), [d] after a voiced sound or a vowel (played), and [ɪd] after the alveolar stops /t/ and /d/ (waited, wanted).\nThe lecture also notes the irregular plurals that take no allomorph at all: internal vowel change (man, men), the zero morpheme (sheep, sheep) and a whole word change (child, children).",
  },
  {
    prompt: "What is morphophonology, and why does a single morpheme change its sound? Use the terms morpheme, allomorph, voicing and epenthesis in your answer, with examples.",
    keyPoints: [
      "Morphology studies word formation; phonology studies the sound system",
      "Morphophonology analyses why one morpheme changes sound in different environments",
      "An allomorph is the actual phonetic realisation of the morpheme",
      "Voiced sounds vibrate the vocal folds, voiceless sounds do not",
      "Sibilants force an epenthetic vowel, as in buses",
      "The same morpheme therefore has several shapes but one meaning",
    ],
    model: "Morphology is the study of word formation and the internal structure of words, and phonology is the study of the sound system of a language. Put together they give morphophonology: the analysis of the phonological variations of a morpheme, that is, why one and the same morpheme changes its sound according to the phonetic environment around it.\nThe concrete shape a morpheme takes in a given word is its allomorph. The plural morpheme is one morpheme with three allomorphs, [s], [z] and [ɪz].\nThe reason is the behaviour of the sounds next to it. Voiced sounds are produced with the vocal folds vibrating (b, d, g, v, m, n, l, r and all vowels); voiceless sounds are produced without that vibration (p, t, k, f, θ, s, ʃ, tʃ). After a voiceless sound the plural surfaces as voiceless [s], as in cats and books, because the vocal folds are already still. After a voiced sound or a vowel it surfaces as voiced [z], as in ways and fans, because the voicing carries on.\nAfter a sibilant the two sounds would merge, so an epenthetic vowel [ɪ] is inserted to separate them, giving [ɪz] in buses and judges.\nSo the morpheme keeps one meaning but changes its shape to fit its neighbours: the variation is phonetic, not semantic.",
  },
  {
    prompt: "What does syntax study? State the syntactic rules with an example of each, and explain valency and its types.",
    keyPoints: [
      "Syntax studies sentence structure: the rules that govern how words combine",
      "The name comes from Greek syn + taxis, arrangement",
      "Word order: I want these books, not *want these I books",
      "Agreement: the verb agrees with its subject, the determiner with its noun",
      "Complements, prepositions and cases: verbs differ in how many complements they take",
      "Hierarchy changes meaning: more intelligent leaders",
      "Valency: avalent, monovalent, divalent, trivalent",
    ],
    model: "Syntax is the part of linguistics that studies sentence structure: the rules, principles and processes that govern how words are put together into sentences. The word comes from the Greek syntaxis, from syn (together) and taxis (arrangement).\nThe lecture gives three syntactic rules.\n1. Word order. English is SVO, so we say I want these books; *want these I books is ungrammatical.\n2. Agreement. The subject agrees with the verb and the determiner agrees with the noun: He wants this book, not *He want this book; I want these books, not *I want this books.\n3. Complements, prepositions and cases. Verbs differ in how many complements they take: give takes two, so I gave Mary a book is fine, while see takes one, so *I see Mary a book is not. The choice of preposition and the case of the pronoun matter too: I see her, not *I see she.\nThe lecture adds hierarchical structure: the same words can mean different things depending on how they group, as in more (intelligent leaders) against (more intelligent) leaders. And syntax is not only about meaning: a sentence can be grammatical and still make no sense.\nValency is the number of complements a verb requires. There are four types: avalent, with no complement, as in it rains; monovalent, with a subject only, as in the baby slept; divalent, with a subject and one object, as in she reads books; and trivalent, with a subject and two complements, as in I gave Mary a book.",
  },
  {
    prompt: "Distinguish open and closed word classes. Then list the closed classes, with an example of each and the position each one takes in the sentence.",
    keyPoints: [
      "Open classes take new members over time: nouns, verbs, adjectives, adverbs",
      "Closed classes have a small fixed membership: determiners, pronouns, prepositions, conjunctions, auxiliaries",
      "Determiner goes before the noun",
      "Auxiliary goes before the verb",
      "Pronoun stands for a noun or a noun phrase",
      "Conjunction joins equal parts; preposition introduces a prepositional phrase",
    ],
    model: "An open class is one that new words enter over time: new nouns, new verbs, new adjectives and new adverbs appear constantly, as when google became the verb to google. A closed class has a small number of members and new items are added very rarely.\nThe closed classes, with an example and the position each takes:\nDeterminers (Det): a, the, many, any, my, her. They go before the noun, before any adjective: the blue book.\nAuxiliaries (Aux): will, may, must, can, have. They go before the verb: will go, have seen, must leave.\nPronouns (Pron): I, you, she, them. They stand for a noun or a noun phrase: she instead of the girl.\nConjunctions (Conj): and, but, or. They join two items of the same kind: she sang and he played.\nPrepositions (P): in, on, to, from. They introduce a prepositional phrase: on the table, from the pool.\nOpen classes, by contrast, are described by their morphology, their syntax and their semantics: a noun takes a plural and usually a determiner and names a person, thing or place; a verb takes tense and agreement and describes an action, process or state; an adjective takes comparative and superlative and modifies a noun; an adverb often comes from an adjective with -ly and modifies a verb, an adjective or another adverb.",
  },
  {
    prompt: "State the phrase structure rules for S, NP, VP, PP and AdjP, and explain what a phrase structure rule tells us. Then show coordination and embedding with one rule and one example each.",
    keyPoints: [
      "S → NP VP: every simple sentence splits into a subject and a predicate",
      "NP → Det (Adj) N and NP → NP PP",
      "VP → V NP, VP → V AdvP",
      "PP → P NP; AdjP → Adv Adj",
      "A phrase structure rule states what a phrase is made of and in what order",
      "Coordination: S → S Conj S, VP → V NP Conj NP",
      "Embedding: CP → C S, as in I think that she left",
    ],
    model: "A phrase structure rule states what a phrase of a given category is made of, and in what order its parts come. It is written with the category on the left and its parts on the right of the arrow.\nThe basic rule is S → NP VP: every simple sentence splits into a subject noun phrase and a predicate verb phrase. In she reads some books, the NP is she and the VP is reads some books.\nNoun phrase rules: NP → Det (Adj) N, as in the blue book; and NP → NP PP, where a prepositional phrase modifies the noun, as in the blue book on the table. PP → P NP, as in on the table.\nVerb phrase rules: VP → V NP, where the verb takes an object, as in reads some books; and VP → V AdvP, where an adverb phrase modifies the verb, as in arrived late. AdvP → Adv, as in late or quickly.\nAdjective phrase rule: AdjP → Adv Adj, as in extremely angry, where the adverb modifies the adjective and not the noun: the extremely angry man.\nCoordination joins two items of the same category, so the two parts must match: S → S Conj S in she sang and he played, and VP → V NP Conj NP in she bought apples and oranges.\nEmbedding puts one clause inside another. A complement phrase is a clause introduced by a complementizer, CP → C S, and it can sit inside a VP: in I think that she left, the VP is think + CP, and the CP is that + S.",
  },
];

export const nahwExamTrees: ExamTree[] = [
  {
    sentence: "She reads some books.",
    rules: "S → NP VP · VP → V NP · NP → Det N",
    tree: "S\n+-- NP\n|   \\-- Pron: She\n\\-- VP\n    +-- V: reads\n    \\-- NP\n        +-- Det: some\n        \\-- N: books",
  },
  {
    sentence: "The little boy chases his dog.",
    rules: "S → NP VP · VP → V NP · NP → Det (Adj) N",
    tree: "S\n+-- NP\n|   +-- Det: The\n|   +-- Adj: little\n|   \\-- N: boy\n\\-- VP\n    +-- V: chases\n    \\-- NP\n        +-- Det: his\n        \\-- N: dog",
  },
  {
    sentence: "The blue book on the table is mine.",
    rules: "S → NP VP · NP → NP PP · PP → P NP · NP → Det (Adj) N",
    tree: "S\n+-- NP\n|   +-- NP\n|   |   +-- Det: The\n|   |   +-- Adj: blue\n|   |   \\-- N: book\n|   \\-- PP\n|       +-- P: on\n|       \\-- NP\n|           +-- Det: the\n|           \\-- N: table\n\\-- VP\n    +-- V: is\n    \\-- NP\n        \\-- Pron: mine",
  },
  {
    sentence: "The extremely angry man left quickly.",
    rules: "S → NP VP · NP → Det AdjP N · AdjP → Adv Adj · VP → V AdvP · AdvP → Adv",
    tree: "S\n+-- NP\n|   +-- Det: The\n|   +-- AdjP\n|   |   +-- Adv: extremely\n|   |   \\-- Adj: angry\n|   \\-- N: man\n\\-- VP\n    +-- V: left\n    \\-- AdvP\n        \\-- Adv: quickly",
  },
  {
    sentence: "The girl in the red dress arrived late.",
    rules: "S → NP VP · NP → NP PP · PP → P NP · NP → Det (Adj) N · VP → V AdvP",
    tree: "S\n+-- NP\n|   +-- NP\n|   |   +-- Det: The\n|   |   \\-- N: girl\n|   \\-- PP\n|       +-- P: in\n|       \\-- NP\n|           +-- Det: the\n|           +-- Adj: red\n|           \\-- N: dress\n\\-- VP\n    +-- V: arrived\n    \\-- AdvP\n        \\-- Adv: late",
  },
  {
    sentence: "She bought apples and oranges.",
    rules: "S → NP VP · VP → V NP Conj NP · NP → N",
    tree: "S\n+-- NP\n|   \\-- Pron: She\n\\-- VP\n    +-- V: bought\n    +-- NP\n    |   \\-- N: apples\n    +-- Conj: and\n    \\-- NP\n        \\-- N: oranges",
  },
  {
    sentence: "I think that she left.",
    rules: "S → NP VP · VP → V CP · CP → C S",
    tree: "S\n+-- NP\n|   \\-- Pron: I\n\\-- VP\n    +-- V: think\n    \\-- CP\n        +-- C: that\n        \\-- S\n            +-- NP\n            |   \\-- Pron: she\n            \\-- VP\n                \\-- V: left",
  },
  {
    sentence: "Alphons asked his dog for a beer.",
    rules: "S → NP VP · VP → V NP PP · PP → P NP · NP → Det N · NP → PropN",
    tree: "S\n+-- NP\n|   \\-- PropN: Alphons\n\\-- VP\n    +-- V: asked\n    +-- NP\n    |   +-- Det: his\n    |   \\-- N: dog\n    \\-- PP\n        +-- P: for\n        \\-- NP\n            +-- Det: a\n            \\-- N: beer",
  },
];

export const nahwExamSubject = "علم النحو والصرف";

export const nahwTreeRules = "S → NP VP · VP → V NP · NP → Det (Adj) N · NP → NP PP · PP → P NP · VP → V AdvP · AdjP → Adv Adj · S → S Conj S · VP → V NP Conj NP · CP → C S";
