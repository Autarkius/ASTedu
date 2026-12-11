import type { Quiz } from "./types";

// Question bank for the style analysis subject, built from the four chapters.
// Everything is in English: prompts, options, feedback and model answers.
// Arabic appears only inside the material being analysed. The essay pool keeps
// the questions printed at the end of each chapter, with a model answer and
// key points for the grader to check against.
export const stylisticsQuiz: Quiz = {
  subject: "تحليل الأسلوب",
  cardTitle: "اختبار تدريبي على المنهج",
  title: "Practice exam: Stylistics",
  note: "Every question comes from the four chapters of the course. True or false and multiple choice grade themselves as you answer; the essay questions are checked against a model answer after you write.",
  essayIntro:
    "Answer two or three of these questions. Each one is printed at the end of a chapter. Write your answer, then check it against the model answer. Nothing you type here is saved.",
  trueFalse: [
    {
      prompt: "The label 'the English language' refers to one single homogeneous phenomenon.",
      answer: false,
      reason: "The chapter opens by saying the label refers to a complex of many varieties used in all kinds of situations in many parts of the world."
    },
    {
      prompt: "Stylistics is essentially a part of linguistics.",
      answer: true,
      reason: "Linguistics is the scientific study of language, and stylistics studies aspects of language variation, so it falls inside the discipline."
    },
    {
      prompt: "The evaluative sense of style is descriptive and objective.",
      answer: false,
      reason: "It is a value judgment on the overall effect, with no primary reference to formal characteristics, so it is neither descriptive nor objective."
    },
    {
      prompt: "A feature that is restricted to a limited number of social contexts is called a stylistically significant feature.",
      answer: true,
      reason: "That is exactly the definition given in the aim of stylistics: such a feature is also called stylistically distinctive."
    },
    {
      prompt: "The foreign learner already has an intuitive sense of what is appropriate in English.",
      answer: false,
      reason: "The foreign learner has no intuitive sense of appropriateness or taboo because he did not grow up in the English linguistic climate, which is why he needs to develop a sense of style."
    },
    {
      prompt: "Of the four common senses of the word 'style', the first and second come nearest to the sense the authors mean.",
      answer: true,
      reason: "The chapter says the first sense (one person's habits) and the second (a group's habits) are the ones the book works with."
    },
    {
      prompt: "In stylistic analysis, the first step is the objective one.",
      answer: false,
      reason: "The first step is intuitive and subjective. The objectivity claimed for stylistics lies in the ability to talk objectively about language events within a theoretical framework."
    },
    {
      prompt: "Description is logically prior to interpretation, and interpretation is logically prior to evaluation.",
      answer: true,
      reason: "This is the order the chapter sets out: description involves analysis, which comes before understanding, and a work must be understood before it can be judged."
    },
    {
      prompt: "Foregrounding is a term borrowed from art criticism.",
      answer: true,
      reason: "The chapter takes the foreground and background of a painting and applies the pair to language."
    },
    {
      prompt: "Parallelism holds the lexical items constant while the structure is varied.",
      answer: false,
      reason: "It is the other way round: structural features are held constant and lexical items are varied."
    },
    {
      prompt: "Simple repetition is the most powerful method of foregrounding open to a poet.",
      answer: false,
      reason: "The chapter calls simple repetition a relatively restricted method, and treats parallelism as the much more interesting one."
    },
    {
      prompt: "The parallelism rule says that parallel structures invite the reader to look for meaning connections between the parts that are varied.",
      answer: true,
      reason: "That is the rule as the chapter states it, illustrated by wounded and bruised, transgressions and iniquities."
    },
    {
      prompt: "Marked forms of a sentence occur only in literary language.",
      answer: false,
      reason: "Marked forms also occur in conversation, when speakers want to create particular effects or meanings."
    },
    {
      prompt: "A descriptive grammar records what native speakers actually do with language.",
      answer: true,
      reason: "It describes what happens when language is used rather than what somebody says should happen."
    },
    {
      prompt: "A non-finite verb phrase carries information about tense, modality and aspect.",
      answer: false,
      reason: "That information belongs to finite verb phrases. Non-finite verbs, whether infinitives, gerundives or past participles, carry none of it."
    },
    {
      prompt: "In 'As the day was pleasant, Madame Valmonde drove over to L'Abri', the first clause is subordinate.",
      answer: true,
      reason: "It cannot stand on its own, and the conjunction as defines a causal link, which makes it a subordinate clause."
    },
    {
      prompt: "Aspect tells us whether an action or state is completed or not.",
      answer: true,
      reason: "The chapter contrasts I'm watching EastEnders, still incomplete, with I watched EastEnders last night, over and done."
    },
    {
      prompt: "In a sentence, the predicate is everything that comes after the subject.",
      answer: true,
      reason: "The subject is the noun phrase that starts the sentence and the predicate is everything to its right, contracted forms included."
    },
    {
      prompt: "Complete synonymy between two words is very rare.",
      answer: true,
      reason: "The chapter says so, and shows that watch and observe differ: you observe three statues, you do not watch them."
    },
    {
      prompt: "Metonymy works by a similarity between two things.",
      answer: false,
      reason: "Similarity is the basis of metaphor and simile. Metonymy replaces a name with the name of something associated with it."
    },
    {
      prompt: "Synecdoche is a type of metonymy in which a part is used for the whole.",
      answer: true,
      reason: "Black tie, strings and wheels are the chapter's examples, and so is nineteen hands lost for nineteen people."
    },
    {
      prompt: "In 'the cash machine ate my card', the metaphor is explicit because both tenor and vehicle are stated.",
      answer: false,
      reason: "It is embedded: the vehicle is only implied by the verb ate, which is why it is far less predictable than an X is Y metaphor."
    },
    {
      prompt: "Pathetic fallacy and anthropomorphic metaphor are the same device.",
      answer: false,
      reason: "Anthropomorphic metaphor gives human attributes to non-human things. Pathetic fallacy makes the world mirror human emotions, as the weather does in Middlemarch."
    },
    {
      prompt: "An oxymoron combines contradictory words or images.",
      answer: true,
      reason: "Loving hate, heavy lightness and cold fire in Romeo's speech are the chapter's examples."
    }
  ],
  choices: [
    {
      prompt: "Which of these is not one of the four common senses of 'style' distinguished in the chapter?",
      options: [
        "the language habits of one person",
        "the language habits shared by a group",
        "the effectiveness of a mode of expression",
        "the historical development of a dialect"
      ],
      answer: 3,
      reason: "The four senses are the individual, the group, the evaluative sense and literary language only. Historical development is not one of them."
    },
    {
      prompt: "The chapter says the study of the varieties of English should be put on a more systematic basis because:",
      options: [
        "personal feelings alone cannot settle disputes over interpretation",
        "varieties of English are becoming fewer",
        "grammar books are out of date",
        "foreign learners outnumber native speakers"
      ],
      answer: 0,
      reason: "Disputes over a textbook, a form or a poem end in stalemate when they rest on personal feelings, so linguistic analysis is needed."
    },
    {
      prompt: "A stylistic theory should be able to tell us all of the following except:",
      options: [
        "what a variety is",
        "what differentiates one variety from another",
        "which variety is the most beautiful",
        "how many varieties there are"
      ],
      answer: 2,
      reason: "The chapter lists definition, differentiation, types and number. Judging beauty belongs to the evaluative sense, which stylistics sets aside."
    },
    {
      prompt: "'Style is the man' is described as a mistaken confusion between:",
      options: [
        "individual language habits and personality",
        "group habits and social class",
        "evaluative style and literary style",
        "spoken and written varieties"
      ],
      answer: 0,
      reason: "The first sense covers one person's language habits, and the chapter warns against confusing those habits with the person's character."
    },
    {
      prompt: "Which sequence does the chapter give for the core of literary criticism?",
      options: [
        "evaluation, description, interpretation",
        "description, interpretation, evaluation",
        "interpretation, description, evaluation",
        "description, evaluation, interpretation"
      ],
      answer: 1,
      reason: "Description comes first, interpretation follows, and evaluation depends on interpretation."
    },
    {
      prompt: "A normal paradigm for the line 'we burn daylight' would be:",
      options: [
        "we burn paper, wood, coal, oil, fuel",
        "we waste time, we lose time, we kill time",
        "we burn daylight, we burn moonlight, we burn starlight",
        "daylight burns, the sun burns, the sky burns"
      ],
      answer: 0,
      reason: "The normal paradigm is the set of possible substitution instances for burn, which shows the object must be concrete and combustible."
    },
    {
      prompt: "Foregrounding is best defined as:",
      options: [
        "the psychological effect of deviation, which makes a part of a text perceptually prominent",
        "any repetition of a word or structure",
        "the background of norms a text is read against",
        "the author's stated intention in a text"
      ],
      answer: 0,
      reason: "Deviation is the linguistic phenomenon; foregrounding is its psychological effect on the reader."
    },
    {
      prompt: "In Ted Hughes's line 'he yawns wide red', the grammatical deviation is that:",
      options: [
        "an adjective phrase follows an intransitive verb instead of a copular verb",
        "a noun is used where a verb is expected",
        "the subject and the verb are inverted",
        "a preposition ends the clause"
      ],
      answer: 0,
      reason: "Wide red would normally follow a linking verb such as be. After yawns it seems to describe the mouth and the action at once, a meaning blend."
    },
    {
      prompt: "The phrase 'wide red' is also semantically deviant because:",
      options: [
        "its headword is an adjective, and colours are not normally thought of as having physical dimensions",
        "red is a colour word borrowed from another language",
        "the adjective is in the wrong comparative form",
        "it repeats a word used earlier in the poem"
      ],
      answer: 0,
      reason: "A road can be wide because it is a physical object, but the extent of a colour is variable, so the phrase stretches the adjective's normal use."
    },
    {
      prompt: "In 'He was kicked, beaten and lupped', the reader can guess the meaning of lupped because:",
      options: [
        "parallelism lets us infer that it is an unpleasant, violent physical action",
        "the word is a known dialect form",
        "the sentence is semantically deviant throughout",
        "lupped is a dead metaphor"
      ],
      answer: 0,
      reason: "The parallel structure carries the meaning of the two known verbs over to the invented one."
    },
    {
      prompt: "Which notion of grammar does the chapter on grammar and literary style use?",
      options: [
        "pedagogical grammar",
        "traditional grammar",
        "grammar as speakers' knowledge",
        "comprehensive descriptive grammar, after Quirk et al."
      ],
      answer: 3,
      reason: "The chapter names A Comprehensive Grammar of the English Language as its model."
    },
    {
      prompt: "'Fast asleep she was' is best described as:",
      options: [
        "unmarked, with no element singled out",
        "marked, with a shift of emphasis onto particular words",
        "ungrammatical in English",
        "a non-finite construction"
      ],
      answer: 1,
      reason: "Words have been moved around, which shifts emphasis. 'She fast asleep was' is the version English speakers would not use."
    },
    {
      prompt: "Which of these is a prescriptive rule?",
      options: [
        "do not split an infinitive",
        "the plural morpheme has three allomorphs",
        "adverbs can modify a whole clause",
        "the passive changes the arrangement of arguments"
      ],
      answer: 0,
      reason: "Prescriptive rules are instructions about correct usage, and the split infinitive is the chapter's example, with to boldly go."
    },
    {
      prompt: "In 'the old stick with the ivory handle', the phrase 'with the ivory handle' is:",
      options: [
        "a premodifier",
        "a postmodifier",
        "the head noun",
        "a determiner"
      ],
      answer: 1,
      reason: "It comes after the head noun stick, so it postmodifies it. Old, before the noun, is the premodifier."
    },
    {
      prompt: "Which verb describes a state or attribute rather than an action?",
      options: [
        "eat",
        "drive",
        "belong",
        "play"
      ],
      answer: 2,
      reason: "The chapter uses belong, be and turn out to show that the label 'doing word' for verbs is misleading."
    },
    {
      prompt: "Mood in the verb phrase gives information about:",
      options: [
        "the speaker's attitude, such as possibility, certainty or obligation",
        "whether the action is complete",
        "when the action happened",
        "who performs the action"
      ],
      answer: 0,
      reason: "Mood or modality covers possibility, certainty, doubt, obligation, permission and suggestion. Completion is aspect and time is tense."
    },
    {
      prompt: "'But Melchior she did not leave' is marked because:",
      options: [
        "the direct object comes before the subject and the main verb",
        "the sentence has no main verb",
        "the subject is a pronoun",
        "the verb is non-finite"
      ],
      answer: 0,
      reason: "Normal order is subject, verb, object. Putting Melchior first creates a structural contrast with the two clauses before it."
    },
    {
      prompt: "The first sentence of the Wise Children extract, 'The red-haired woman, smiling, waving to the disappearing shore.', breaks a rule because:",
      options: [
        "it has no main finite verb yet stands as an independent unit",
        "it begins with a determiner",
        "it contains a relative clause",
        "it uses the past tense"
      ],
      answer: 0,
      reason: "A sentence normally has a subject and a predicate with a verb phrase. Here the participles leave it without a main finite verb."
    },
    {
      prompt: "'John eats oranges but he won't touch bananas and apples are out of the question' is:",
      options: [
        "a simple sentence",
        "a coordinated sentence of three clauses",
        "a subordinate sentence",
        "a sentence with no main clause"
      ],
      answer: 1,
      reason: "Three clauses are joined by conjunctions, and each could stand alone as a complete sentence."
    },
    {
      prompt: "Which trope is explicitly signalled by like or as?",
      options: [
        "simile",
        "metaphor",
        "metonymy",
        "synecdoche"
      ],
      answer: 0,
      reason: "The signal is what separates a simile from a metaphor, which makes the same comparison with no like or as."
    },
    {
      prompt: "Mark Antony's 'lend me your ears' is an example of:",
      options: [
        "metonymy, naming something by an associated thing",
        "simile",
        "oxymoron",
        "pathetic fallacy"
      ],
      answer: 0,
      reason: "Ears are associated with listening, and the request stands for paying attention. The chapter lists it among its metonymy examples."
    },
    {
      prompt: "'Nineteen hands lost as cement freighter sinks' uses:",
      options: [
        "synecdoche, a part standing for the whole person",
        "a dead metaphor",
        "an extended metaphor",
        "a mixed metaphor"
      ],
      answer: 0,
      reason: "Hand stands for the whole person, which is the definition of synecdoche."
    },
    {
      prompt: "In Dickinson's 'The Forests galloped till they fell', the vehicle is:",
      options: [
        "the horses",
        "the forests",
        "the falling",
        "the wildness of the movement"
      ],
      answer: 0,
      reason: "The forests are the tenor, the horses the vehicle carried over by gallop, and the shared movement and wildness are the ground."
    },
    {
      prompt: "'The foot of a bed' is an example of:",
      options: [
        "a dead metaphor",
        "an extended metaphor",
        "an explicit metaphor",
        "metonymy"
      ],
      answer: 0,
      reason: "The metaphor has been absorbed into everyday language, so users no longer notice it is one."
    },
    {
      prompt: "The patchwork quilt model of word meaning claims that:",
      options: [
        "every word fits exactly, with no gaps or overlaps",
        "word meanings overlap freely",
        "meaning depends entirely on context",
        "every language has the same set of words"
      ],
      answer: 0,
      reason: "It is a useful starting point, but the chapter shows gaps such as Schadenfreude and overlaps such as watch and observe."
    },
    {
      prompt: "Which pair is an absolute opposite?",
      options: [
        "alive and dead",
        "old and young",
        "big and small",
        "hot and cold"
      ],
      answer: 0,
      reason: "Absolute opposites are mutually exclusive. Old and young are comparative, since the same age can be young to one person and old to another."
    }
  ],
  essayPool: [
    {
      chapter: "Chapter One",
      prompt: "Write short notes on the following topic: 'Why do we need stylistics?'",
      model: "English is not one homogeneous thing but a complex of many varieties used in different situations around the world. Each variety is definably distinct, yet most speakers cannot say precisely what a variety is, what separates it from another, or how many exist. A stylistic theory is needed to answer that. Language also has to fit the situation: the same person uses one variety at home, another with friends and a third at work, and ignoring the conventions of a situation turns language from a help into a barrier. The native speaker has intuitive knowledge of appropriateness but only for the uses he meets; the foreign learner has no intuitive sense at all and needs a sense of style. Finally, disputes over the interpretation of a textbook, a form or a poem cannot be settled by personal feelings alone, so the varieties of English need to be studied on a systematic, linguistic basis.",
      keyPoints: [
        "English is a complex of many varieties, not one homogeneous language",
        "Each variety is definably distinct, but speakers cannot say what a variety is or how many exist without a theory",
        "The situation decides which variety is appropriate, and ignoring the conventions makes language a barrier",
        "The native speaker's intuition covers only familiar uses; the foreign learner has none and needs a sense of style",
        "Disputes over interpretation cannot rest on personal feelings, so the varieties need systematic linguistic study",
        "The book's question: what are the linguistic features that characterize the main varieties of English"
      ]
    },
    {
      chapter: "Chapter One",
      prompt: "What does it mean to have a 'sense of style'?",
      model: "A sense of style is a semi-instinctive knowledge of linguistic appropriateness and, more important, of taboo, close to what a fluent native speaker has. The native speaker picks up this knowledge by growing up in the linguistic climate; he knows which variety fits which situation and senses when a use is out of place. The foreign learner has no such intuition, because he knows only what he was taught in language lessons, so he has to build the sense deliberately. He needs to be made aware of the difference between common and rare types of language behaviour, of the alternatives open to him in a given situation, and of what he must avoid if he wants to be accepted. The chapter stresses that this ability does not come easily, and that many language-teaching institutions give too little training for it.",
      keyPoints: [
        "A semi-instinctive knowledge of linguistic appropriateness and taboo",
        "It corresponds as closely as possible to the fluent native speaker's knowledge",
        "The native speaker acquires it by growing up in the language; the foreign learner has no intuition and knows only what he was taught",
        "It includes awareness of common versus rare language behaviour and of the alternatives available in a situation",
        "It does not come easily and is often under-trained in language teaching"
      ]
    },
    {
      chapter: "Chapter One",
      prompt: "What is the concern of stylistics? Clarify.",
      model: "Stylistics studies certain aspects of language variation and is therefore part of linguistics, the discipline that studies language scientifically. Saying that it studies style explains little, so the chapter defines its aim as analysing language habits in order to do three things: identify, from the mass of features common to English, those features restricted to certain kinds of social context; explain, where possible, why those features were used rather than the alternatives; and classify them into categories based on their function in the social context. The unit of analysis is the feature, any bit of speech or writing a person can single out, and a feature confined to a limited set of contexts is stylistically significant. The underlying hypothesis is that any use of language displays features that identify it with one or more extra-linguistic contexts.",
      keyPoints: [
        "Stylistics is part of linguistics and studies aspects of language variation",
        "Aim one: identify the features restricted to certain kinds of social context",
        "Aim two: explain why those features were used rather than the alternatives",
        "Aim three: classify the features by their function in the social context",
        "A feature is any bit of speech or writing a person can single out; a stylistically significant feature is restricted to limited contexts",
        "The hypothesis: any use of language displays features that identify it with one or more extra-linguistic contexts"
      ]
    },
    {
      chapter: "Chapter One",
      prompt: "There are at least four commonly occurring senses of the term 'style', clarify.",
      model: "First, style can mean the language habits of one person, as in Shakespeare's style or the study of disputed authorship. The chapter warns that this is often confused with personality, and that in practice we concentrate on a writer's unusual or original features. Second, it can mean the habits shared by a group at one time or over a period: the Augustan poets, Old English heroic poetry, the style of civil service forms. Third, the evaluative sense treats style as the effectiveness of a mode of expression, saying the right thing in the most effective way, so that calling a style clear or refined is a value judgment on the overall effect rather than a description of formal features. Fourth, style can be restricted to literary language, the good or beautiful writing a critic studies, a sense that is partly evaluative and partly descriptive. The chapter adopts the first and second senses.",
      keyPoints: [
        "Sense one: the language habits of one person, with the warning that this is not the same as personality",
        "Sense two: the language habits shared by a group at one time or over a period",
        "Sense three: the evaluative sense, the effectiveness of a mode of expression, which is not descriptive or objective",
        "Sense four: literary language only, partly evaluative and partly descriptive",
        "The chapter works with the first and second senses"
      ]
    },
    {
      chapter: "Chapter One",
      prompt: "What is meant by 'feature' in stylistics?",
      model: "A feature is any bit of speech or writing that a person can single out from the general flow of language. That covers a particular word, part of a word, a sequence of words, or a way of uttering a word, so the notion is deliberately broad and ranges from a single morpheme to an intonation pattern. Features matter to stylistics when they are restricted to a limited number of social contexts, and such a feature is called stylistically significant or stylistically distinctive. The first task of the stylistician is to identify the whole range of features that people intuitively feel to be stylistically significant and to fix a precise meta-language for talking about them, so that any use of language can be described and compared with any other.",
      keyPoints: [
        "A feature is any bit of speech or writing a person can single out from the flow of language",
        "It can be a word, part of a word, a sequence of words, or a way of uttering a word",
        "A feature restricted to a limited number of social contexts is stylistically significant or distinctive",
        "Stylisticians need a precise meta-language to name and compare features"
      ]
    },
    {
      chapter: "Chapter One",
      prompt: "What are the three aims of stylistics?",
      model: "The first aim is to analyse language habits so as to identify, out of the general mass of features common to English, those features that are restricted to certain kinds of social context. The second is to explain, where possible, why such features have been used as opposed to the other alternatives available to the writer or speaker. The third is to classify those features into categories based on their function in the social context. Together the three aims turn an intuitive sense that something is stylistically marked into an explicit, testable description that links linguistic form to its social function.",
      keyPoints: [
        "Identify the features restricted to certain kinds of social context",
        "Explain why those features were used rather than the alternatives",
        "Classify the features into categories based on their function in the social context"
      ]
    },
    {
      chapter: "Chapter One",
      prompt: "Mention the three tasks of the stylisticians.",
      model: "The first task is to identify the entire range of linguistic features that people intuitively feel to be stylistically significant, and to specify a precise way of talking about them, that is, a meta-language. The second is to outline a method of analysis that organizes those features so that any one use of language can be compared with any other. The third is to decide the function of the features by classifying them into categories based on the kind of extra-linguistic purpose they serve. The chapter adds a note on objectivity: the first step of any analysis is intuitive, and the objectivity stylistics claims lies in the stylistician's ability to talk objectively about language events inside a theoretical framework.",
      keyPoints: [
        "Identify the range of stylistically significant features and specify a meta-language for them",
        "Outline a method of analysis that makes any use of language comparable with any other",
        "Decide the function of the features by classifying them by extra-linguistic purpose",
        "Objectivity lies in talking about language events within a theoretical framework, not in the first intuitive step"
      ]
    },
    {
      chapter: "Chapter Two",
      prompt: "There was quite a lot of discussion as to whether linguists could really be of help to the literary critic, explain.",
      model: "Stylistics spans the borders of two subjects, literature and linguistics, so it can look like either one depending on where you stand. When modern linguists began to analyse literature, the question was whether a linguistic description could really help a critic whose business is interpretation and evaluation. The chapter calls this a border dispute over territory, and says it was often acrimonious. Its answer is to set the debate aside and judge stylistic analysis by seeing it in action. The argument it then makes is that description is logically prior to understanding, and interpretation is logically prior to evaluation, so a systematic linguistic description belongs to the core of criticism rather than to its periphery. Stylistics relates linguistic facts to meaning as explicitly as possible, and in doing so it supports the critic's interpretation instead of replacing it.",
      keyPoints: [
        "Stylistics spans literature and linguistics and can look like either",
        "The dispute was over whether linguistic description can help the critic's interpretation and evaluation",
        "The chapter calls it a border dispute over territory and prefers to judge stylistics by seeing it in action",
        "Description is logically prior to understanding and interpretation is logically prior to evaluation",
        "Stylistics relates linguistic facts to meaning explicitly, so it belongs to the core of good criticism"
      ]
    },
    {
      chapter: "Chapter Two",
      prompt: "How does the stylistic analysis of literature differ from traditional practical criticism?",
      model: "The two overlap, because practical critics also appeal to textual evidence to support what they say, and the more detailed forms of practical criticism come close to stylistic analysis. The difference is in part one of degree rather than kind: the evidence a practical critic uses tends to be much more selective than what a stylistician brings to bear, which is why stylistics can be seen as the logical extension of practical criticism. To avoid partiality, stylisticians make their descriptions and analyses as detailed, systematic and thorough as possible. There is also a difference of kind. For many critics the main interest is a new interpretation or a new view of a work, while stylistics is at least as interested in established interpretations, because it wants the rules and procedures readers intuitively apply. It asks not only what a text means but how it comes to mean it.",
      keyPoints: [
        "Both use textual evidence, so there is considerable overlap",
        "The difference is in part one of degree: the critic's evidence is much more selective",
        "Stylistics is the logical extension of practical criticism and avoids partiality by being detailed, systematic and thorough",
        "A difference of kind: critics prize new interpretations, stylistics also studies established ones",
        "Stylistics asks how a text comes to mean what it does, not only what it means"
      ]
    },
    {
      chapter: "Chapter Two",
      prompt: "As a way to unravel meaning, conduct a stylistic analysis for the following metaphorical construction: 'Come, we burn daylight, ho!'",
      model: "The analysis starts from the fact that daylight cannot normally be the object of burn. The verb takes an object denoting a concrete, combustible material that is destroyed or used up when burnt, and daylight does not belong to that class. A normal paradigm makes the point: we burn paper, wood, coal, oil, fuel. Set against the abnormal paradigm, we burn daylight, the line is shown to deviate from the rules of English. Because it cannot be literally true, we look for a non-literal interpretation: daylight is the medium in which we act, and using it up means wasting time, so the line says that we are wasting time. Context completes the reading. The burning is literal, the torches the Montagues carry, and the daylight is metaphorical, so the line is a joke as well as a dead metaphor. The interpretation therefore rests on linguistic, contextual and general world knowledge together.",
      keyPoints: [
        "Daylight cannot normally be the object of burn, which requires something concrete and combustible",
        "Normal paradigm: burn paper, wood, coal, oil, fuel; abnormal paradigm: burn daylight",
        "The line cannot be literally true, so a non-literal interpretation is built",
        "The likely meaning is that time is being wasted, a fairly dead metaphor",
        "In context the burning is literal (torches) and the daylight metaphorical, so the line is a joke",
        "The interpretation combines linguistic, contextual and general world knowledge"
      ]
    },
    {
      chapter: "Chapter Two",
      prompt: "Write short notes on 'linguistic deviation' and its foregrounding effect, clarifying some ways of deviation with examples.",
      model: "Linguistic deviation is one of the most fundamental concepts in stylistic analysis: a use of language that breaks the rules or norms of English, as burn daylight breaks the rule about what can be burnt. It is common in poetry but occurs in other literary writing and in non-literary writing too. Deviation has a psychological effect: the deviant part becomes especially noticeable and perceptually prominent, and this effect is called foregrounding, a term borrowed from art criticism, where the foreground of a painting holds the subject matter against a background. In language the background is what is linguistically normal, and the foreground is what does not conform. Ways of deviating include inversion, as in the lines from Esther's Tomcat where the verb and subject are split and the eyes seem to appear from nowhere; grammatical deviation, as in he yawns wide red, where an adjective phrase follows an intransitive verb and blends two meanings; and semantic deviation, since the headword red is an adjective and colours are not thought of as having physical dimensions. Red then links with blood and the next word fangs, building a predatory image.",
      keyPoints: [
        "Deviation breaks the rules or norms of English, as burn daylight does",
        "It is common in poetry but occurs in other literary and non-literary writing",
        "Foregrounding is the psychological effect of deviation, making the part perceptually prominent",
        "The term is borrowed from art criticism, where foreground holds the subject matter against a background",
        "In language the background is the linguistically normal and the foreground is what does not conform",
        "Examples: inversion in Esther's Tomcat; grammatical deviation in he yawns wide red; semantic deviation because red has no physical dimension",
        "The deviations build the image of the cat as predatory and fearsome"
      ]
    },
    {
      chapter: "Chapter Three",
      prompt: "There are two ways of looking at grammar when we analyze texts. Clarify.",
      model: "The two ways are the prescriptive and the descriptive. A prescriptive approach assumes that a native speaker's usage can be right or wrong, and it issues instructions that have to be followed for a sentence to be stylistically correct: do not start a sentence with and, do not split an infinitive, do not end a sentence with a preposition, do not use they for a non-specific singular person. Non-standard features such as the double negative are treated as plainly wrong. A descriptive approach records what native speakers actually do with the language and describes what happens when it is used, rather than what somebody says should happen. The chapter works descriptively, following Quirk et al., and shows why it matters: in literary language the structures of grammar are deliberately stretched or disrupted, as in the Angela Carter extract where three sentences begin with and and the last ends with the preposition of, and a prescriptive reading would have to call that bad form instead of asking what effect it produces.",
      keyPoints: [
        "Prescriptive grammar treats usage as right or wrong and issues rules",
        "Prescriptive examples: no sentence-initial and, no split infinitive, no final preposition, no singular they",
        "Descriptive grammar records what native speakers actually do and describes usage",
        "The chapter adopts the descriptive approach, following Quirk et al.",
        "Literary texts deliberately stretch or break the rules, as Carter does with and and with the final of",
        "A descriptive approach lets us ask what effect a deviation produces instead of judging it wrong"
      ]
    },
    {
      chapter: "Chapter Three",
      prompt: "In the following extract, explain the linguistic potential that is used by the writer to produce some kind of aesthetic effect: 'It is most mad and moonly / and less it shall unbe / than all the sea which only / is deeper than the sea.'",
      model: "The lines get their effect from grammatical and lexical deviation. Moonly is not an established English adjective: the suffix -ly normally turns an adjective into an adverb, and here it is attached to a noun to make an adjective, so the word is invented on a pattern the reader knows. Unbe is the same move with a verb: the prefix un- normally negates an adjective, and applying it to be produces a verb meaning something like cease to be, which no dictionary records. Most mad and moonly uses most as an intensifier in front of an adjective, which is normal, so the frame is ordinary while the word filling it is not. Less it shall unbe than all the sea sets up a comparison whose second term is the sea, and the sea is then said to be deeper than itself, a paradoxical construction that cannot be literally true. The reader is pushed to build a meaning rather than receive one: the sea's depth is being used as the measure of something beyond measurement, and the strangeness of the grammar carries that sense of something surpassing nature.",
      keyPoints: [
        "Moonly is an invented adjective: -ly normally forms adverbs, and here it is added to a noun",
        "Unbe is an invented verb: un- normally negates adjectives, and here it negates be",
        "The ordinary frame (most + adjective, shall + verb) makes the invented words stand out",
        "Less ... than all the sea which only is deeper than the sea is paradoxical and cannot be literally true",
        "The deviation forces the reader to construct the meaning instead of receiving it",
        "The effect is a sense of something surpassing nature, carried by the strangeness of the grammar"
      ]
    },
    {
      chapter: "Chapter Three",
      prompt: "In the following headline, two words are being used in classes other than the ones usually assigned to them. Clarify: 'Six questioned over plot to make weapon deals with criminals'.",
      model: "The first is six. Six normally works as a numeral determiner inside a noun phrase, as in six people, and cannot stand on its own as the head. In the headline it heads the subject noun phrase by itself, so a numeral is doing the work of a noun and the reader supplies the missing people from the situation. The second is weapon. Weapon is a noun, and in weapon deals it sits in the slot before another noun where an adjective normally goes, so a noun is premodifying a noun and doing adjective duty, in the way of a newspaper headline. The headline also leaves out the auxiliary and the relative pronoun, since the full form would be six people were questioned over a plot to make deals in weapons with criminals. The effect of the class shifts and the ellipsis together is compression: the headline packs a passive clause, a purpose clause and a manner phrase into a few words, which is the register the reader expects from news writing.",
      keyPoints: [
        "Six is normally a numeral determiner and here heads the noun phrase as a noun",
        "Weapon is normally a noun and here premodifies deals in the adjective slot",
        "The headline also drops the auxiliary and relative pronoun, as headlines do",
        "The full form would be something like six people were questioned over a plot to make deals in weapons with criminals",
        "The shifts and the ellipsis produce compression, the register of news writing"
      ]
    },
    {
      chapter: "Chapter Three",
      prompt: "In the following lines, identify the word classes of 'brillig', 'slithy', 'toves', 'gyre', 'gimble' and 'wabe', then clarify whether these words are open or closed class words: 'Twas brillig and the slithy toves / Did gyre and gimble in the wabe.'",
      model: "The classes can be recovered from the grammatical slots the words fill. Brillig follows was as its complement, so it is an adjective. Slithy comes between a determiner and a noun, the position of a premodifying adjective, so it is an adjective too. Toves is plural and follows the adjective, so it is the head noun of the noun phrase. Gyre follows the auxiliary did in the base form, so it is a verb, and gimble is coordinated with gyre by and, so it is a verb as well. Wabe follows the preposition in, so it is the head noun of the prepositional phrase. All six are open class words, since adjectives, nouns and verbs are classes that take in new members, which is exactly why invented words can be slotted into them and still be understood. Closed class words such as prepositions, pronouns, determiners and conjunctions could not be invented this way without destroying the structure that lets us read the lines at all.",
      keyPoints: [
        "Brillig is an adjective, the complement of was",
        "Slithy is an adjective, premodifying the noun",
        "Toves is a plural noun, the head of the noun phrase",
        "Gyre is a verb after the auxiliary did; gimble is a verb coordinated with it",
        "Wabe is a noun, the object of the preposition in",
        "All six are open class words: adjectives, nouns and verbs accept new members",
        "Closed class words could not be invented like this, because they carry the structure"
      ]
    },
    {
      chapter: "Chapter Three",
      prompt: "In the passage below, Angela Carter uses a series of non-finite verb phrases in an unusual way, clarify: 'You spent your childhood on the road, here today, gone tomorrow: you grew up a restless man. You loved change. And fornication. And trouble. And, funnily enough, towards the end, you loved butterflies. Peregrine Hazard, lost among the butterflies, lost in the jungle, vanished away as neatly and completely as if you had become the object of one of those conjuring tricks you were so fond of.'",
      model: "In the final sentence, vanished is the third element in a series of non-finite verb phrases that postmodify the head noun phrase Peregrine Hazard: lost among the butterflies, lost in the jungle, vanished away. Read in that series, vanished is a past participle and the sentence has no main finite verb at all, which makes it ungrammatical in the ordinary sense. It could be read as finite, with vanished away as the main verb of a complete sentence, and that would probably have been the most likely reading if vanished had not been the third part of a descriptive sequence. The sentence is complicated further by a change of subject: the passage moves from direct address to the character in the second person, you loved change, you grew up a restless man, to referring to him in the third person, Peregrine Hazard. The effect is that the man is described as a set of states rather than as the doer of an action, and the sentence fades out the way the character does.",
      keyPoints: [
        "Vanished is the third element in a sequence of non-finite verb phrases postmodifying Peregrine Hazard",
        "The series is lost among the butterflies, lost in the jungle, vanished away",
        "Read as non-finite, the sentence has no main finite verb and is ungrammatical in the normal sense",
        "It could be read as finite, Peregrine Hazard vanished away, and the series is what rules that reading out",
        "The passage shifts from second person address (you) to third person reference (Peregrine Hazard)",
        "The effect is that the character is described as states rather than as the doer of an action"
      ]
    },
    {
      chapter: "Chapter Three",
      prompt: "In the following extract, what is the rule that has been broken in the first sentence? And in what way is the final sentence marked? 'The red-haired woman, smiling, waving to the disappearing shore. She left the maharajah; she left innumerable other lights o'passing love in towns and cities and theatres and railway stations all over the world. But Melchior she did not leave.'",
      model: "The first sentence breaks the rule that a sentence consists of a subject and a predicate, with a verb phrase in the predicate. The red-haired woman is a noun phrase, and what follows it is a pair of participles, smiling and waving, so the sentence has no main finite verb. It looks as if it should be attached to another clause, yet it stands alone as an independent unit, which is a deliberate deviation. The final sentence is marked because the normal order of English is subject, verb, object, and here the direct object Melchior is placed before the subject and the main verb: but Melchior she did not leave. That fronting creates a structural contrast with the two clauses before it, she left the maharajah and she left innumerable other lights o'passing love, and the contrast in structure reinforces the contrast in meaning, since Melchior is the one she did not leave.",
      keyPoints: [
        "The first sentence has no main finite verb, only the participles smiling and waving",
        "A sentence normally has a subject and a predicate with a verb phrase",
        "The fragment stands alone although it looks as if it should be attached to another clause",
        "The final sentence puts the direct object Melchior before the subject and main verb",
        "Normal English order is subject, verb, object, so this is a marked structure",
        "The fronting echoes and reinforces the contrast with the two preceding she left clauses"
      ]
    },
    {
      chapter: "Chapter Four",
      prompt: "There are two ways of looking at grammar when we analyze texts, clarify.",
      model: "The two ways are prescriptive and descriptive. A prescriptive approach treats a native speaker's usage as right or wrong and lays down instructions for stylistically correct sentences: do not start a sentence with and, do not split an infinitive, do not end a sentence with a preposition. A descriptive approach describes what happens when the language is used and records what native speakers actually do, which is the approach the course takes. The choice matters for analysis because literature works by stretching and disrupting the structures of grammar. Where a prescriptive reader sees a mistake, a descriptive reader can ask what the deviation achieves. In the Carter extract, sentences begin with and and the last one ends with of, and those choices are deliberate features of the style rather than failures of correctness.",
      keyPoints: [
        "Prescriptive grammar treats usage as right or wrong and issues rules",
        "Descriptive grammar records what native speakers actually do",
        "The course takes the descriptive approach",
        "Literary texts stretch and disrupt grammatical structures deliberately",
        "The descriptive view lets us ask what a deviation achieves instead of calling it a mistake"
      ]
    },
    {
      chapter: "Chapter Four",
      prompt: "What is the difference between open and closed class words?",
      model: "The open classes are the nouns, verbs, adjectives and adverbs, and they are open because the language keeps taking in new members: new nouns and verbs arrive with new things and new activities, and an adjective such as moonly or a verb such as unbe can be invented and still understood. The closed classes are the determiners, pronouns, prepositions and conjunctions, and they are closed because they form a small and almost fixed set that a speaker cannot add to: no one invents a new preposition or a new pronoun and expects to be understood. The difference is why invented words in a poem can be read at all. They are placed in open class slots, as brillig and slithy are, and the closed class words around them carry the grammatical structure that tells the reader which slot is which.",
      keyPoints: [
        "Open classes: nouns, verbs, adjectives and adverbs, which accept new members",
        "Closed classes: determiners, pronouns, prepositions and conjunctions, a small almost fixed set",
        "New words can be invented in open classes and still be understood",
        "Closed class words cannot be invented without breaking the structure",
        "The closed class words around an invented word show which slot it fills"
      ]
    },
    {
      chapter: "Chapter Four",
      prompt: "In the following extract, explain the linguistic potential that is used by the writer to produce some kind of aesthetic effect: 'It is most mad and moonly / and less it shall unbe / than all the sea which only / is deeper than the sea.'",
      model: "The effect comes from deviation at the level of the word and of the sentence. Moonly is built by adding the adverb-forming suffix -ly to a noun, which produces an adjective the language does not have, and unbe is built by adding the negative prefix un- to the verb be, which produces a verb the language does not have. Both inventions sit inside ordinary grammatical frames, most mad and moonly, it shall unbe, so the reader recognises the pattern while the word filling it is new, and the new word is read through the pattern. The comparison less it shall unbe than all the sea which only is deeper than the sea cannot be literally true, because the sea cannot be deeper than itself. That paradox forces the reader to construct a meaning instead of receiving one, and the strained grammar carries the sense of something that surpasses nature and cannot be measured in ordinary terms.",
      keyPoints: [
        "Moonly is an invented adjective, formed by adding -ly to a noun",
        "Unbe is an invented verb, formed by adding un- to be",
        "Ordinary grammatical frames make the invented words stand out and guide their reading",
        "The comparison with the sea that is deeper than the sea is paradoxical and not literally true",
        "The deviation makes the reader construct the meaning",
        "The effect is a sense of something surpassing nature and beyond ordinary measurement"
      ]
    }
  ]
};
