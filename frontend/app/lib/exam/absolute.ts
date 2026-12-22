import type { AbsoluteSection } from "./types";

// The 70 essay questions he sent, transcribed from the PDF in its own order
// and wording, under the PDF's own six section headings. The model answers
// are the file's, not ours: every one of them is the PDF text verbatim.

export const nahwAbsoluteSubject = "علم النحو والصرف";

export const nahwAbsoluteTitle = "COMPREHENSIVE LINGUISTICS — ESSAY QUESTIONS & MODEL ANSWERS";

export const nahwAbsoluteSections: AbsoluteSection[] = [
  {
    title: "Section 1 — Morphology and Morphemes",
    questions: [
      {
        n: 1,
        prompt: "Define morphology and explain its role in the study of language.",
        model: "Morphology is the branch of linguistics that studies the internal structure of words and the rules used to form words. It examines how words are built from smaller units called morphemes, which carry meaning or grammatical function. Morphology helps us understand how words are formed, how their forms change, and how new or unfamiliar words can be understood. It is important in language learning because knowledge of word structure supports vocabulary development and grammatical understanding.",
      },
      {
        n: 2,
        prompt: "Explain what a morpheme is and why it is considered the smallest unit of meaning or grammatical function.",
        model: "A morpheme is the smallest unit in a language that carries meaning or grammatical function. It cannot be divided into smaller parts that still carry the same kind of meaning or function. For example, the word unhappy contains the morphemes un- and happy. The morpheme happy carries the main lexical meaning, while un- adds the meaning of negation. In cats, cat carries the lexical meaning and -s expresses plural number. Morphemes therefore help explain both the meaning and grammatical structure of words.",
      },
      {
        n: 3,
        prompt: "Differentiate between free morphemes and bound morphemes, giving examples.",
        model: "Free morphemes can stand alone as independent words. Examples include book, run, and happy. Bound morphemes cannot stand alone and must be attached to another morpheme. Examples include the prefix un- in unhappy and the suffix -ed in walked. Free morphemes usually provide the main lexical meaning, while bound morphemes add information or modify the meaning or grammatical form of a word.",
      },
      {
        n: 4,
        prompt: "Explain the difference between prefixes and suffixes, with examples.",
        model: "Prefixes and suffixes are types of bound morphemes. A prefix is attached to the beginning of a word, while a suffix is attached to the end. For example, un- is a prefix in unhappy because it comes before the base word happy. The ending -ed is a suffix in walked because it comes after walk. Prefixes and suffixes can be used in word formation, and suffixes can also express grammatical information.",
      },
      {
        n: 5,
        prompt: "Discuss the difference between inflectional and derivational morphemes.",
        model: "Inflectional morphemes modify a word to express grammatical information such as tense, number, aspect, or comparison, without changing its basic meaning or grammatical category. Examples include -s in cats, -ed in walked, and -ing in running. Derivational morphemes create a new word or change the meaning or grammatical category of an existing word. Examples include -ness in happiness, re- in redo, and -ly in quickly. Thus, inflection mainly expresses grammatical information, whereas derivation forms new words or changes their meaning or category.",
      },
      {
        n: 6,
        prompt: "Explain how inflectional morphemes express grammatical information in English.",
        model: "Inflectional morphemes express grammatical information by changing the form of a word. They can mark number, possession, tense, agreement, aspect, and comparison. For example, the suffix -s marks plural nouns in cats and third-person singular present verbs in runs. The suffix -ed can mark past tense in walked, while -ing marks the progressive form in running. The endings -er and -est express comparative and superlative forms, as in bigger and biggest. These changes do not normally create a new grammatical category.",
      },
      {
        n: 7,
        prompt: "Describe the ways in which nouns, verbs, and adjectives are inflected in English.",
        model: "Nouns are inflected to show plurality and possession, as in cats and John's book. Verbs are inflected to show tense, agreement, and aspect. For example, -ed marks past tense in walked, -s marks third-person singular present tense in runs, and -ing appears in the progressive form running. Adjectives can be inflected to show comparison through -er and -est, as in bigger and biggest. These forms provide grammatical information while keeping the word in the same general grammatical category.",
      },
      {
        n: 8,
        prompt: "Why is morphological knowledge important for English as a Foreign Language (EFL) learners?",
        model: "Morphological knowledge is important for EFL learners because it helps them understand how words are built and how their forms relate to meaning and grammar. By recognizing roots, prefixes, and suffixes, learners can work out the meanings of unfamiliar words and increase their vocabulary. Morphology also helps learners use grammatical forms correctly, including plurals, verb tenses, and comparative adjectives. It therefore supports word recognition, word production, vocabulary acquisition, and general linguistic competence.",
      },
      {
        n: 9,
        prompt: "Discuss the main morphological difficulties that EFL learners may experience.",
        model: "EFL learners may experience difficulty with irregular word forms, such as go and went or mouse and mice, because these forms cannot always be predicted by regular rules. They may also struggle to recognize roots, prefixes, and suffixes, especially when derivational morphology changes a word's meaning or grammatical category. Another difficulty involves cognates and false friends: words that look similar in two languages may have different meanings. For example, the Spanish word embarazada means pregnant, not embarrassed. These difficulties can affect vocabulary learning and grammatical accuracy.",
      },
      {
        n: 10,
        prompt: "Explain how knowledge of roots, prefixes, and suffixes can help learners understand unfamiliar vocabulary.",
        model: "Knowledge of roots, prefixes, and suffixes helps learners analyze unfamiliar words instead of treating each word as completely new. A root carries the central meaning, while a prefix or suffix adds information or changes the meaning or grammatical category. For example, recognizing un- in unhappy helps a learner understand the negative meaning, while recognizing -ness in happiness shows that the word is a noun related to the adjective happy. This awareness can help learners infer meanings, recognize word relationships, and develop vocabulary.",
      },
    ],
  },
  {
    title: "Section 2 — Word Formation Processes",
    questions: [
      {
        n: 11,
        prompt: "Define word formation and explain why languages create new words.",
        model: "Word formation refers to the processes through which new words are created or existing words are modified. Languages need new words to name new objects, ideas, activities, technologies, and experiences. English uses several word formation processes, including affixation, compounding, conversion, reduplication, blending, clipping, acronyms and initialisms, back-formation, and borrowing. These processes allow the vocabulary of a language to develop and respond to changing communication needs.",
      },
      {
        n: 12,
        prompt: "Explain affixation as a word formation process and distinguish between prefixes and suffixes.",
        model: "Affixation is the process of adding a bound morpheme, called an affix, to a root or base to form a word. It is one of the most common word formation processes in English. A prefix is added to the beginning of a base, as in dis- + agree = disagree. A suffix is added to the end of a base, as in happy + -ness = happiness. Affixation can change a word's meaning or grammatical category, depending on the affix used.",
      },
      {
        n: 13,
        prompt: "What is compounding? Explain how compounds are formed and give examples.",
        model: "Compounding is a word formation process in which two or more free morphemes are combined to create a new word. Each part can function as an independent word, but together they form a compound with a particular meaning. Examples include toothbrush, formed from tooth and brush, and blackboard, formed from black and board. Compounding allows speakers to create words by combining existing vocabulary items.",
      },
      {
        n: 14,
        prompt: "Explain conversion, also known as zero derivation, and illustrate how a word can change its grammatical category without an affix.",
        model: "Conversion, or zero derivation, is a word formation process in which a word changes its grammatical category without the addition of an affix. The form of the word remains the same, but it is used in a different grammatical function. For example, Google can be used as a noun referring to a company and as a verb in to google. Similarly, run is a verb in to run and a noun in a run. The change in category takes place without adding a prefix or suffix.",
      },
      {
        n: 15,
        prompt: "Define reduplication and explain how repeating all or part of a word can create a new form.",
        model: "Reduplication is a word formation process in which all or part of a word is repeated to create a new form. In English, examples include bye-bye and tick-tock. The repeated material may be the whole word or only part of it. Although reduplication is not as common in English as some other word formation processes, it is one way in which new expressions and forms can be created.",
      },
      {
        n: 16,
        prompt: "What is blending? Explain how blends are formed and give examples.",
        model: "Blending is a word formation process in which parts of two existing words are combined to form a new word. The new word contains material from both source words. For example, brunch combines breakfast and lunch, while smog combines smoke and fog. Blending is different from ordinary compounding because it usually combines parts of words rather than two complete free morphemes.",
      },
      {
        n: 17,
        prompt: "Explain clipping as a word formation process and provide examples.",
        model: "Clipping is the process of shortening a longer word by removing one or more of its parts while keeping its general meaning. For example, phone is clipped from telephone, and ad is clipped from advertisement. Clipping produces a shorter and often more convenient form that can be used in everyday communication. The shortened form usually belongs to the same grammatical category as the original word.",
      },
      {
        n: 18,
        prompt: "Differentiate between acronyms and initialisms, giving examples of each.",
        model: "Acronyms and initialisms are formed from the initial letters of a group of words. The difference is in pronunciation. An acronym is pronounced as a single word, such as NATO. An initialism is pronounced by saying the names of its individual letters, such as FBI. Both processes create shorter forms that are easier to use than the full expressions.",
      },
      {
        n: 19,
        prompt: "Explain back-formation and borrowing as word formation processes, giving examples.",
        model: "Back-formation is a word formation process in which a new word is created by removing what appears to be an affix from an existing word. For example, edit was formed from editor, and burgle from burglar. Borrowing occurs when a language adopts a word from another language. English examples include piano, borrowed from Italian, and yoga, borrowed from Sanskrit. Both processes contribute to the growth of the English vocabulary.",
      },
    ],
  },
  {
    title: "Section 3 — Morphophonemics and Allomorphy",
    questions: [
      {
        n: 20,
        prompt: "Define phonology, morphology, and morphophonemics, and explain how these areas are related.",
        model: "Phonology is the study of the sound system of a language, while morphology studies the internal structure of words and the formation of words from morphemes. Morphophonemics, also called morphophonology, examines the relationship between morphological units and their phonological realization. It explains why the pronunciation of a morpheme may vary according to the sounds around it. For example, the English plural morpheme is pronounced differently in cats, bags, and buses, although it expresses the same grammatical meaning.",
      },
      {
        n: 21,
        prompt: "What is morphophonology? Explain why the pronunciation of a morpheme may change according to its phonetic environment.",
        model: "Morphophonology is the study of the phonological variations of morphemes. A morpheme is an abstract grammatical or meaningful unit, but its actual pronunciation may change depending on the surrounding sounds. These variations often make pronunciation easier or allow sounds to fit together naturally. For example, the English plural ending is pronounced [s] in cats, [z] in bags, and [ɪz] in buses. The choice of pronunciation depends on the final sound of the noun stem.",
      },
      {
        n: 22,
        prompt: "Differentiate between a morpheme and an allomorph, using the English plural morpheme as an example.",
        model: "A morpheme is the abstract smallest unit of meaning or grammatical function, whereas an allomorph is one of the different forms in which a morpheme is pronounced or realized. The English plural is one morpheme because it expresses the grammatical meaning of plurality. However, it has different allomorphs: [s] in cats, [z] in bags, and [ɪz] in buses. These forms sound different but perform the same grammatical function.",
      },
      {
        n: 23,
        prompt: "Explain the three regular allomorphs of the English plural morpheme: [s], [z], and [ɪz].",
        model: "The English regular plural morpheme has three main allomorphs: [s], [z], and [ɪz]. The [s] form occurs after voiceless consonants that are not sibilants, as in cats and books. The [z] form occurs after voiced consonants and vowels, as in bags and fans. The [ɪz] form occurs after sibilant sounds, as in buses and watches. The three forms express the same meaning of plurality, but their pronunciation is determined by the final sound of the noun stem.",
      },
      {
        n: 24,
        prompt: "Under what phonological conditions are the plural allomorphs [s] and [z] used? Give examples.",
        model: "The plural allomorph [s] is used after voiceless consonants that are not sibilants. Examples include cats, books, cliffs, and graphs. The plural allomorph [z] is used after voiced consonants and vowels, where voicing continues naturally into the plural ending. Examples include bags, fans, ways, and doves. The selection of [s] or [z] therefore depends mainly on whether the final sound of the noun stem is voiceless or voiced.",
      },
      {
        n: 25,
        prompt: "Explain why the allomorph [ɪz] occurs after sibilant sounds, and give examples.",
        model: "The allomorph [ɪz] occurs after sibilant sounds such as /s/, /z/, /ʃ/, /ʒ/, /tʃ/, and /dʒ/. These sounds have a hissing or shushing quality. If the plural ending were added without a vowel, the result could contain two difficult consecutive sibilant sounds. The vowel [ɪ] is inserted between them to make pronunciation easier. Examples include buses, watches, judges, and mazes.",
      },
      {
        n: 26,
        prompt: "Discuss the irregular ways of forming plurals in English, including vowel change, zero marking, and suppletion.",
        model: "English has several irregular ways of forming plural nouns. In vowel change, the vowel inside the word changes, as in man becoming men and goose becoming geese. In zero marking, the singular and plural forms are identical, as in sheep and deer. In suppletion, a different form is used to express the plural, as in child becoming children. These patterns do not follow the regular addition of the plural suffix -s.",
      },
      {
        n: 27,
        prompt: "Explain vowel change (ablaut or mutation) as a type of irregular plural formation.",
        model: "Vowel change, also called ablaut or mutation, is an irregular plural formation process in which the vowel inside a noun changes to form the plural. Instead of adding the regular plural ending -s, the word changes its internal vowel. Examples include man becoming men and goose becoming geese. The change in the vowel marks the difference between singular and plural forms.",
      },
      {
        n: 28,
        prompt: "Describe zero plural formation and suppletion, giving examples.",
        model: "Zero plural formation occurs when a noun has the same form in both singular and plural contexts. The plural is not marked by an additional suffix, as in sheep and deer. Suppletion occurs when the plural form is different from the singular form rather than being formed by a regular suffix or a simple internal change. Examples include child and children, and ox and oxen. Both are irregular plural patterns in English.",
      },
      {
        n: 29,
        prompt: "Describe the three allomorphs of the regular English past-tense morpheme: [t], [d], and [ɪd].",
        model: "The regular English past-tense morpheme has three allomorphs: [t], [d], and [ɪd]. The [t] form occurs after voiceless consonants other than /t/, as in packed, kissed, and laughed. The [d] form occurs after voiced consonants other than /d/ and after vowels, as in robbed, cleaned, and freed. The [ɪd] form occurs after the alveolar stops /t/ and /d/, as in waited and padded. These pronunciations all express the same past-tense meaning.",
      },
      {
        n: 30,
        prompt: "Explain the phonological conditions for the use of [t], [d], and [ɪd] in regular past-tense forms.",
        model: "The pronunciation of the regular past-tense ending depends on the final sound of the verb stem. The allomorph [t] follows a voiceless consonant, except /t/, as in packed. The allomorph [d] follows a voiced consonant, except /d/, or a vowel, as in cleaned and played. The allomorph [ɪd] follows /t/ or /d/, as in waited and padded. The vowel in [ɪd] separates similar stop sounds and makes the form easier to pronounce.",
      },
      {
        n: 31,
        prompt: "Compare the allomorphy of the English plural morpheme with the allomorphy of the regular past-tense morpheme.",
        model: "Both the English plural morpheme and the regular past-tense morpheme have more than one phonological realization. The plural morpheme has the allomorphs [s], [z], and [ɪz], while the past-tense morpheme has [t], [d], and [ɪd]. In both cases, the choice of allomorph depends on the final sound of the stem. The plural forms express number, whereas the past-tense forms express tense. The additional vowel in [ɪz] and [ɪd] helps separate sounds that would otherwise be difficult to pronounce together.",
      },
    ],
  },
  {
    title: "Section 4 — Valency and Grammatical Operations",
    questions: [
      {
        n: 32,
        prompt: "Define valency and explain what is meant by the number of arguments required by a verb.",
        model: "Valency refers to the number of participants or arguments that a verb requires to form a grammatically complete construction. A verb may require no real participant, one participant, two participants, or three participants. For example, sleep requires one participant in John slept, while give requires three participants in John gave Mary a book. Valency therefore describes the relationship between a verb and the participants needed to complete its meaning and grammatical structure.",
      },
      {
        n: 33,
        prompt: "Explain avalent verbs and show why the subject in 'It rains' is considered a dummy subject.",
        model: "An avalent verb requires no real participant or argument. The sentence It rains is an example because the verb rain does not require a person or thing that performs the action. The word it occupies the grammatical subject position, but it does not refer to a real participant. It is therefore called a dummy subject or expletive subject. The sentence is grammatically complete even though the subject does not represent an actual participant in the event.",
      },
      {
        n: 34,
        prompt: "Define monovalent, divalent, and trivalent verbs, giving examples of each.",
        model: "A monovalent verb requires one participant, as in John slept, where John is the only argument. A divalent verb requires two participants, as in John ate an apple, where John and an apple are the two arguments. A trivalent verb requires three participants, as in John gave Mary a book, where John is the giver, Mary is the recipient, and a book is the thing given. These categories are based on the number of arguments required by the verb.",
      },
      {
        n: 35,
        prompt: "Compare avalent, monovalent, divalent, and trivalent verbs, using examples.",
        model: "Valency classifies verbs according to the number of arguments they require. An avalent verb requires no real participant, as in It rains, where it is only a dummy subject. A monovalent verb requires one participant, as in John slept. A divalent verb requires two participants, as in John ate an apple. A trivalent verb requires three participants, as in John gave Mary a book. The difference between the four types is the number of participants needed to complete the verb's construction.",
      },
      {
        n: 36,
        prompt: "Explain how morphological marking can change the valency of a verb.",
        model: "Morphological marking can change a verb's valency by adding an affix or other morphological element that changes the number of participants involved. In some languages, a causative affix increases valency by introducing a person or thing that causes an action to happen. The lecture illustrates the change with the contrast between The water boiled and He boiled the water. In the first sentence, the verb is intransitive and has one participant. In the second, an agent is added, making the verb transitive.",
      },
      {
        n: 37,
        prompt: "What is a causative construction? Explain how causative marking can increase valency.",
        model: "A causative construction expresses a situation in which one participant causes another participant to perform an action or undergo a process. Causative marking can increase the valency of a verb because it introduces an additional causer into the construction. For example, The water boiled describes a process involving the water, while He boiled the water introduces a person who causes the water to boil. Some languages use specific morphological affixes to express this increase in valency.",
      },
      {
        n: 38,
        prompt: "Differentiate between morpholexical and morphosyntactic operations.",
        model: "Morpholexical operations change the semantic representation or meaning of a construction. The resultative construction The chef sliced the onion thin is an example because thin describes the resulting state of the onion. Morphosyntactic operations change the arrangement or perspective of a sentence while preserving its core meaning. Passive formation is an example: The police caught the thief becomes The thief was caught by the police. The first type affects meaning, while the second changes grammatical structure and perspective.",
      },
      {
        n: 39,
        prompt: "Explain the resultative construction as a morpholexical operation, using the example 'The chef sliced the onion thin.'",
        model: "A resultative construction is a morpholexical operation in which an expression describes the state that results from an action. In The chef sliced the onion thin, the verb sliced describes the action, while thin describes the resulting state of the onion. The onion becomes thin as a result of the chef's slicing. The construction therefore adds information about the result of the action and changes the semantic representation of the event.",
      },
      {
        n: 40,
        prompt: "Explain passive construction as a morphosyntactic operation, using an active and passive example.",
        model: "Passive construction is a morphosyntactic operation because it changes the grammatical arrangement and perspective of a sentence while preserving its core meaning. For example, the active sentence The police caught the thief can become The thief was caught by the police. In the passive sentence, the object of the active sentence moves into the subject position. Morphology is also involved because the passive uses the auxiliary was and the past participle caught.",
      },
      {
        n: 41,
        prompt: "What is dative shift? Explain it with the examples 'She sent a letter to her friend' and 'She sent her friend a letter.'",
        model: "Dative shift is a morphosyntactic operation in which the arrangement of the recipient and the thing transferred changes without changing the basic meaning of the sentence. In She sent a letter to her friend, the recipient appears in a prepositional phrase beginning with to. In She sent her friend a letter, the recipient her friend appears before the direct object a letter. Both sentences describe the same basic event, but they use different syntactic arrangements.",
      },
    ],
  },
  {
    title: "Section 5 — Syntax and Sentence Structure",
    questions: [
      {
        n: 42,
        prompt: "Define syntax and explain why it is important in the study of language.",
        model: "Syntax is the branch of linguistics that studies the rules, principles, and processes governing sentence structure. It explains how words combine to form phrases, clauses, and sentences, and how word order contributes to grammatical structure. Studying syntax helps learners construct sentences accurately, understand how different structures express different meanings, and process spoken and written language. It is therefore essential for clear communication and language competence.",
      },
      {
        n: 43,
        prompt: "Explain the typical Subject-Verb-Object (SVO) word order in English.",
        model: "The typical word order in English is Subject-Verb-Object, usually abbreviated as SVO. The subject identifies the person or thing performing the action or being described, the verb expresses the action or state, and the object identifies the entity affected by the action. In John saw the movie, John is the subject, saw is the verb, and the movie is the object. This order is a common pattern in English declarative sentences.",
      },
      {
        n: 44,
        prompt: "Identify the subject, verb, and object in an English sentence and explain the function of each.",
        model: "In an English sentence, the subject is the noun or pronoun that performs the action or is being described. The verb expresses an action, process, or state, while the object is the person or thing affected by the action. In John is reading a book, John is the subject, is reading is the verb phrase, and a book is the object. Identifying these elements helps explain the basic structure of a sentence and the relationships between its parts.",
      },
      {
        n: 45,
        prompt: "Discuss the four main sentence types: simple, compound, complex, and compound-complex, with examples.",
        model: "A simple sentence contains one independent clause, as in She walked to the store. A compound sentence contains two or more independent clauses joined by a coordinating conjunction, as in She walked to the store, and she bought some groceries. A complex sentence contains one independent clause and at least one dependent clause, as in Although she was tired, she walked to the store. A compound-complex sentence contains at least two independent clauses and one or more dependent clauses, as in Although she was tired, she walked to the store, and she bought some groceries.",
      },
      {
        n: 46,
        prompt: "Define a phrase and explain the role of its head word.",
        model: "A phrase is a group of words that functions as a single unit within a sentence. It is built around a head word, which determines the type of phrase and plays the central role in its structure. For example, a noun is the head of a noun phrase, an adjective is the head of an adjective phrase, and a verb is the head of a verb phrase. In the phrase the tall man, man is the head, so the whole phrase is a noun phrase.",
      },
      {
        n: 47,
        prompt: "Describe the main phrase types in English: noun phrase, verb phrase, adjective phrase, adverb phrase, and prepositional phrase.",
        model: "The main phrase types are identified by their heads. A noun phrase is built around a noun, as in the tall man. A verb phrase is built around a verb, as in is reading a book. An adjective phrase is built around an adjective, as in very interesting. An adverb phrase is built around an adverb, as in very slowly. A prepositional phrase begins with a preposition and contains a noun phrase as its object, as in to the store. Each phrase functions as a unit in a sentence.",
      },
      {
        n: 48,
        prompt: "Explain the syntactic functions of subject, predicate, object, complement, and adjunct.",
        model: "The subject is the part of a sentence that performs the action or is being described. The predicate contains the verb and says something about the subject. The object receives or is affected by the action of the verb. A complement provides additional information about the subject or object, often after a linking verb or a verb that assigns a description. An adjunct adds optional information such as time, place, manner, or reason. For example, in The cat sat on the mat, The cat is the subject and sat on the mat is the predicate; on the mat provides additional place information.",
      },
      {
        n: 49,
        prompt: "Differentiate between an object and a complement, giving examples.",
        model: "An object is a sentence element that is affected by or involved in the action expressed by the verb. In She ate an apple, an apple is the object because it is what she ate. A complement provides information needed to complete or describe the subject or object. In He is a teacher, a teacher is a subject complement because it identifies the subject after the linking verb is. In They elected her president, president is an object complement because it describes the object her.",
      },
      {
        n: 50,
        prompt: "Discuss the main English word-order patterns: canonical order, inversion, fronting, and expletive constructions.",
        model: "English commonly uses canonical Subject-Verb-Object order, as in John saw the movie. Inversion occurs when an auxiliary verb comes before the subject, especially in questions, as in Did John see the movie? Fronting places a sentence element at the beginning for emphasis, as in Yesterday, I saw John at the park. Expletive constructions use there or it as a grammatical placeholder, as in There is a book on the table. These patterns show that English word order can vary according to grammatical structure and communicative purpose.",
      },
      {
        n: 51,
        prompt: "Explain inversion in English questions and illustrate the role of auxiliary verbs.",
        model: "Inversion in English questions involves placing an auxiliary verb before the subject. In a statement such as John is reading the book, the auxiliary is comes before the subject to form Is John reading the book? Similarly, John saw the movie becomes Did John see the movie? when the auxiliary do is used. Inversion is an important feature of English question formation because it changes the normal subject-verb order.",
      },
      {
        n: 52,
        prompt: "What is fronting? Explain how it can be used to place emphasis on a sentence element.",
        model: "Fronting is a word-order pattern in which a sentence element is moved to the beginning of the sentence, often to give it emphasis or make it the focus of attention. For example, the sentence I saw John at the park yesterday can be expressed as Yesterday, I saw John at the park. The time expression yesterday is placed first. Fronting changes the usual order of the sentence but does not necessarily change its basic meaning.",
      },
      {
        n: 53,
        prompt: "Explain expletive constructions and the use of 'there' and 'it' as placeholders.",
        model: "Expletive constructions use the words there or it as grammatical placeholders in a sentence. These words occupy the subject position but do not necessarily refer to a specific person or thing. For example, in There is a book on the table, there introduces the existence of a book. In weather expressions such as It rains, it is a dummy subject rather than a real participant. Expletive constructions allow English sentences to follow grammatical patterns even when there is no ordinary referential subject.",
      },
      {
        n: 54,
        prompt: "Define phrase structure rules and explain how they describe the organization of sentences.",
        model: "Phrase structure rules describe how words and phrases combine to form larger grammatical units. They show that sentences have an organized, hierarchical structure rather than being simple strings of words. For example, the rule S → NP VP states that a sentence consists of a noun phrase followed by a verb phrase. Other rules describe the possible structure of noun phrases and verb phrases. These rules help explain how sentences are built and how their parts are related.",
      },
      {
        n: 55,
        prompt: "Explain the phrase structure rules S → NP VP, NP → (Det) (AdjP) N (PP), and VP → V (NP) (PP).",
        model: "The rule S → NP VP means that a sentence consists of a noun phrase and a verb phrase. The rule NP → (Det) (AdjP) N (PP) means that a noun phrase may contain a determiner, an adjective phrase, a noun, and a prepositional phrase; the parentheses show that some elements are optional. The rule VP → V (NP) (PP) means that a verb phrase contains a verb and may also contain a noun phrase or a prepositional phrase. Together, these rules describe common patterns in English sentence structure.",
      },
      {
        n: 56,
        prompt: "What information can a phrase structure tree diagram show about a sentence?",
        model: "A phrase structure tree diagram shows the hierarchical organization of a sentence. It represents the word order, the grammatical category of each word, and the way words group together into phrases. It also shows the relationship between larger units and their smaller parts, as well as the heads of phrases. For example, in The cat sat on the mat, a tree can show the sentence divided into a noun phrase and a verb phrase, with the verb phrase containing the verb and a prepositional phrase.",
      },
      {
        n: 57,
        prompt: "Explain Generative Grammar and the idea of Universal Grammar.",
        model: "Generative Grammar, associated with Noam Chomsky, is a theory that explains how speakers can produce and understand an unlimited number of sentences by using a system of grammatical rules. The lecture presents the idea that human languages share a common deep structure, while differences appear in their surface structures. Universal Grammar is the idea that humans are born with an innate capacity for language and share basic principles of syntactic organization. This theory attempts to explain the human ability to acquire language.",
      },
    ],
  },
  {
    title: "Section 6 — Word Classes, Constituents, and Ambiguity",
    questions: [
      {
        n: 58,
        prompt: "Describe Transformational Grammar and explain how a transformation can form a question.",
        model: "Transformational Grammar explains how a sentence can be changed into a different structure through grammatical transformations while keeping its fundamental meaning. One example is the formation of a question by moving an auxiliary verb before the subject. The statement John is reading the book becomes the question Is John reading the book? The transformation changes the sentence structure and its communicative form without changing the central event being described.",
      },
      {
        n: 59,
        prompt: "Explain Dependency Grammar and how it differs from phrase structure approaches.",
        model: "Dependency Grammar focuses on relationships between individual words. In this approach, one word may govern or depend on another, creating a hierarchical network of word-to-word relationships. It differs from phrase structure approaches because it emphasizes dependencies between words rather than grouping words into phrases represented by phrase structure trees. Both approaches study sentence organization, but they describe the relationships within sentences in different ways.",
      },
      {
        n: 60,
        prompt: "Explain why the sentence 'Colorless green ideas sleep furiously' is grammatically correct but semantically unusual.",
        model: "The sentence Colorless green ideas sleep furiously is grammatically correct because its words are arranged according to English syntactic rules. It contains a noun phrase, ideas, modified by adjectives, and a verb phrase, sleep furiously. However, the sentence is semantically unusual because its words combine in a way that does not produce a logical or meaningful interpretation in ordinary circumstances. The example shows that a sentence can follow grammatical rules without making sense.",
      },
      {
        n: 61,
        prompt: "Explain the difference between syntax and semantics, using examples from the lectures.",
        model: "Syntax studies the structure of sentences and the rules governing how words are arranged, while semantics studies meaning. The sentence Colorless green ideas sleep furiously is syntactically well formed but semantically unusual because its meaning is not logical. By contrast, Sleep ideas colorless furiously green is grammatically incorrect because the words are not arranged according to English syntactic rules. These examples show that grammatical structure and meaning are related but distinct aspects of language.",
      },
      {
        n: 62,
        prompt: "Explain the difference between open word classes and closed word classes, giving examples.",
        model: "Open word classes can accept new members as a language develops. They include nouns, verbs, adjectives, and adverbs. For example, new nouns and verbs can enter English as new objects, activities, and ideas appear. Closed word classes contain a relatively small number of words, and new members are rarely added. They include determiners, pronouns, prepositions, and conjunctions. The distinction is based on how easily a word class can expand.",
      },
      {
        n: 63,
        prompt: "Discuss the morphological, syntactic, and semantic characteristics used to identify nouns, verbs, adjectives, and adverbs.",
        model: "Word classes can be identified through morphological, syntactic, and semantic characteristics. Nouns often form plurals and occur with determiners or adjectives; semantically, they commonly name people, things, and places. Verbs show forms such as past tense and participles, combine with auxiliaries, and express actions, processes, or states. Adjectives can show comparison, modify nouns, and express qualities. Adverbs often end in -ly, modify verbs, adjectives, or other adverbs, and express information such as manner, time, place, or degree. No single characteristic is sufficient in every case, so several types of evidence are considered.",
      },
      {
        n: 64,
        prompt: "Explain the main characteristics of determiners, pronouns, prepositions, and conjunctions.",
        model: "Determiners occur before nouns and may appear with adjectives, as in those noisy cats. They include articles, quantifiers, and possessives. Pronouns stand for nouns or noun phrases and include forms such as I, you, he, she, it, we, and they. Prepositions such as in, on, about, with, and under are usually followed by a noun phrase and express spatial, temporal, or other relationships. Conjunctions such as and, or, and but connect words, phrases, or clauses that have a similar grammatical level.",
      },
      {
        n: 65,
        prompt: "Explain how auxiliary verbs behave differently from normal verbs in questions and negative sentences.",
        model: "Auxiliary verbs can form negatives by taking not directly and can form questions by appearing before the subject. For example, I will not come and Will you come? Normal verbs generally need the auxiliary do to form negatives and questions. For example, I don't want it and Do you know it? It would be incorrect to say I want not it or Know you it in ordinary modern English. Be, have, and do can function as either normal verbs or auxiliaries depending on how they are used.",
      },
      {
        n: 66,
        prompt: "Explain how a word can belong to more than one lexical category, using examples.",
        model: "A word can belong to more than one lexical category depending on how it is used in a sentence. For example, talk is a verb in She talks very much, but it is a noun in She is giving three talks. Similarly, cold is an adjective in It is cold and a noun in I got a cold. Some words can have related meanings across categories, while others can have different meanings. This shows that grammatical category cannot always be identified from the word's form alone; its use in context is also important.",
      },
      {
        n: 67,
        prompt: "Define a constituent and explain why constituents are important in syntactic analysis.",
        model: "A constituent is a word or group of words that functions as a single unit within a sentence. Constituents are important because they reveal how sentences are organized into meaningful grammatical groups. For example, in The dog ate the bone, the dog and the bone each form noun phrases. Identifying constituents helps linguists describe sentence structure, explain relationships between words, and analyze how parts of a sentence can be replaced or moved.",
      },
      {
        n: 68,
        prompt: "Describe the replacement or pro-form test for identifying constituents, with examples.",
        model: "The replacement or pro-form test identifies constituents by checking whether a group of words can be replaced by a pronoun or another pro-form. In The dog ate the bone, the noun phrase the dog can be replaced by he, and the bone can be replaced by it, producing He ate it. A group that can be replaced as a unit is likely to be a constituent. The test helps distinguish complete grammatical units from word sequences that do not function together.",
      },
      {
        n: 69,
        prompt: "Explain the movement test and the cleft test as ways of identifying constituents.",
        model: "The movement test checks whether a group of words can be moved to another position in a sentence while remaining grammatical. For example, The bone can be moved to the beginning in The bone, the dog ate. The cleft test checks whether a group can appear in a cleft construction such as What the dog ate was the bone. If a group can be moved or placed in a cleft construction as a unit, this provides evidence that it is a constituent. These tests are used alongside replacement to analyze sentence structure.",
      },
      {
        n: 70,
        prompt: "Why might a group of words pass one constituency test but fail another?",
        model: "A group of words may pass one constituency test but fail another because constituency tests do not always give identical results. Some tests are sensitive to particular grammatical structures, meanings, or contexts. A sequence may be replaceable in one construction but may not move naturally or fit into a cleft sentence. Therefore, no single test should be treated as decisive in every case. Linguists use several tests together and consider the sentence's structure and interpretation when identifying constituents.",
      },
    ],
  },
];
