import type { Quiz } from "./types";

// Question bank for the creative writing subject, built from the first three
// chapters of the course book and from the shape of the professor's own paper:
// essay answers only, ten questions on the paper and seven answered.
// The pool keeps the questions printed at the end of each chapter, each with a
// model answer and the key points the grader checks against.
export const creativeWritingQuiz: Quiz = {
  subject: "الكتابة الإبداعية",
  cardTitle: "اختبار تدريبي على المنهج",
  title: "Practice exam: Creative Writing",
  note: "Essay answers only, in the shape of the paper: pick any seven of these questions and give each answer the length it deserves. Every question is one printed at the end of a chapter, every answer is checked against a model answer, and nothing you type here is saved.",
  essayIntro:
    "Answer any seven of these questions. Each one is printed at the end of a chapter of the book, which is where she said the questions come from. Write your answer, then check it, then read the model answer and compare. A long question deserves a long answer, a short one a short answer.",
  trueFalse: [],
  choices: [],
  essayPool: [
    {
      chapter: "Chapter One",
      prompt:
        "Define \"creative writing\" as implied in the chapter, and say how it differs from other forms of writing.",
      model:
        "The chapter treats creative writing as writing approached as a made thing: a craft that can be taught and learned, like the workshop crafts it compares itself to, whose purpose is to create worlds in language rather than to transmit information. It opens with Geoffrey de Vinsauf's medieval manual on style, which hammers raw material into sentences and calls the glory of a brief work saying nothing more or less than is fitting, and it imagines the blank page as open space, without dimension or time, where anything can grow and the only constraints are the writer's honesty and the scope of imagination. Three differences follow. Its aim is a world a reader can enter and live in rather than a message delivered, so the reader becomes a co-creator who fills the gaps the writer leaves. Its material is language itself, valued for its sound, rhythm and associations rather than used as a neutral carrier. And it is made by revision, since writing is rewriting, so the writer's own character is reshaped by the work.",
      keyPoints: [
        "Creative writing is writing approached as a made thing: a craft that can be taught and learned.",
        "Its purpose is to create worlds in language rather than to transmit information.",
        "The blank page as open space, limited only by the writer's honesty and imagination.",
        "Language is the material, and the reader is a co-creator who fills the gaps left.",
        "It is made by revision: writing is rewriting.",
      ],
    },
    {
      chapter: "Chapter One",
      prompt:
        "What is meant by \"space-time\" in the context of creative writing, and how does it parallel Einstein's concept in physics?",
      model:
        "In physics, space-time is the four-dimensional fabric made of the three dimensions of ordinary space plus time, a single continuum in which every event in the universe can be located. The chapter borrows the term for what happens on the page. An empty page is open space: it has no dimension, human time makes no claim on it, and anything can happen there. The moment the writer acts and puts words on it, that open space becomes a particular world, with its own latitudes and longitudes and its own time, so writing a poem, a story or a piece of creative nonfiction catalyses a four-dimensional fabric in which space and time become one. The parallel is structural rather than mathematical: as physics locates every event in the space-time plane, the text locates every event of its invented world in a plane the reader can enter, and the writer controls where and when each event sits. The reader then lives their reading-time inside that world, in what the chapter calls a psychological fifth dimension, and becomes its co-creator. The techniques of fiction are ways of handling the time axis directly: flashback, dream, overlapping moments, the order in which information is released.",
      keyPoints: [
        "Space-time in physics: three dimensions of space plus time as one four-dimensional fabric in which every event can be located.",
        "The blank page is open space with no dimension and no time; writing turns it into a particular world with its own space and its own time.",
        "Writing catalyses a four-dimensional fabric in which space and time become one, and the text fixes where and when events happen.",
        "The reader enters that world and lives reading-time in a psychological fifth dimension, as co-creator.",
        "Craft techniques such as flashback, dream and overlapping moments manipulate the time dimension.",
      ],
    },
    {
      chapter: "Chapter One",
      prompt:
        "What is the significance of Hemingway's \"iceberg theory\" to creative writing?",
      model:
        "Hemingway's image is that a novel or poem is the visible part of an iceberg: the text is the tip, and the knowledge and experience the writer brings to making it are the large submerged mass that never appears on the page. Its significance is twofold. First, it defines what the writer has to know. Authority on the page comes from knowing far more about the world, the people and the details than the sentences state, and that surplus shows as confidence and precision in what is shown. Second, it supplies a method of composition: the writer weaves a degree of sparseness into the final text, leaving matters unexplained or untold, elliptically economical without becoming opaque. Those gaps are not failures of information. They are the space an inquiring reader leans into, filling them and writing themselves into the small universe the book has made, which is why the reader is a co-creator and a witness rather than a consumer. The theory also sets the limit: withholding must be shaped and deliberate, since a text that hides what it never knew becomes merely opaque, and the reader stops leaning in.",
      keyPoints: [
        "The finished text is the visible tip; the writer's knowledge and experience are the submerged mass that never appears.",
        "Authority and conviction come from the writer knowing much more than the text states.",
        "Composition works by deliberate sparseness: matters left unexplained or untold, economical without becoming opaque.",
        "The gaps invite the reader to fill them, so the reader co-creates the world of the text.",
        "Withholding must be deliberate, or the writing turns opaque.",
      ],
    },
    {
      chapter: "Chapter One",
      prompt:
        "Explain how creative writing can be both therapeutic and anti-therapeutic.",
      model:
        "The therapeutic case is that writing absorbs the writer and makes him feel more alive, concentrated and euphoric at once, and that it can recover something he had lost without noticing, his sense of wonder. Some writers find the practice therapeutic, and some teachers believe it helps with depression and social rehabilitation; more modestly, it contributes to self-development and self-awareness, because writing wakes you up, forcing you beyond ordinary attention and giving you perspectives on yourself and on others. The anti-therapeutic case is the other half of the same activity. Writers spend a great deal of time producing the opposite of what they wanted, storm-blind language and stillborn literature, and most days this feels more like anti-therapy than art therapy. To make truth through fiction and form, the writer must journey into an abyss in himself, and those journeys are unforgiving rather than consoling, leading to a sense of worthlessness and loss of direction. Good writers also keep a sharpened discrimination that lets very little of their own work pass, which is rewarding only with practice. The chapter's conclusion is that writing is more therapeutic when it is allowed to be both a pleasure and a form of work, rather than an outlet exclusively for emotions.",
      keyPoints: [
        "Therapeutic: writing absorbs the writer, makes him feel alive and can restore a sense of wonder.",
        "It may aid self-development and self-awareness; writing wakes you up beyond ordinary attention.",
        "Anti-therapeutic: the work often yields storm-blind language and stillborn literature instead of what was intended.",
        "Making truth through fiction means a journey into an abyss, with worthlessness and loss of direction.",
        "More therapeutic as both a pleasure and a form of work than as a pure outlet for emotion.",
      ],
    },
    {
      chapter: "Chapter Two",
      prompt:
        "How did the development of printing technology influence the rise of the novel?",
      model:
        "Before print, long prose fiction reached readers mainly as romance, circulating in manuscript and in performance, expensive and addressed to a courtly audience, and its material came from legend, chivalry and magic. Movable-type printing, from the middle of the fifteenth century, made books cheap, repeatable and portable, and by the eighteenth century there was a large literate urban readership, much of it middle class, able to buy them. That market changed what was written. Prose narratives turned to ordinary contemporary life, and they were sold as new stories rather than retellings, which is what the word novel means. Print also made the illusion of authenticity sustainable at scale: Defoe's Robinson Crusoe (1719) pretended to be the autobiography of a real shipwrecked sailor, and Richardson's Pamela (1741) an authentic collection of letters, a pretence that only a printed book could carry to many readers. Print culture brought the commercial apparatus of the form as well: publishers and booksellers who commissioned work, serial publication, and later the circulating library. Ian Watt's observation follows from this: Defoe and Richardson were the first great English writers whose plots came not from mythology, history, legend or previous literature but from contemporary life.",
      keyPoints: [
        "Print made books cheap and repeatable and created a large literate, largely middle-class readership.",
        "Fiction shifted from romance, manuscript and legend to prose about ordinary contemporary life.",
        "Print sustained the pretence of authenticity in Defoe's Crusoe and Richardson's Pamela.",
        "Commercial infrastructure: publishers and booksellers, serial publication, circulating libraries.",
        "Ian Watt: the first plots taken from contemporary life rather than myth, history or legend.",
      ],
    },
    {
      chapter: "Chapter Two",
      prompt:
        "What is meant by the \"life of language\" in the context of creative writing?",
      model:
        "The phrase belongs to the open space of the page: a writer may shape a whole world there, or place very few words there, just enough to show the life of language. So language is treated as something alive rather than as a neutral vehicle that carries information. It has energies of its own: sound and rhythm, the weight and order of syntax, ambiguity, and the associations words have accumulated in use. Creative writing is the practice of letting that life show, which is why the chapter values interest in the energies of language over the wish to be a writer. Two consequences follow. Words are the writer's material, as wood is the carpenter's, and the work is to plane sentences down until each does exactly what it should, since precision rather than ornament is what lets language live. And because language arrives already inhabited, carrying the usage and the writing that came before it, a writer inherits a living tradition of forms and genres and works with its weight. A writer who treats words as labels stops the life; one who listens to them writes prose that keeps moving.",
      keyPoints: [
        "Language is living material, not a neutral carrier of information.",
        "Its life is in sound, rhythm, syntax, ambiguity and accumulated association.",
        "The writer's job is precision, planing sentences down, rather than ornament.",
        "Language arrives inhabited by earlier usage and writing, so the writer inherits a tradition of forms.",
        "Interest in the energies of language, not in being a writer, is what makes writing live.",
      ],
    },
    {
      chapter: "Chapter Two",
      prompt: "Explain the difference between literary fiction and genre fiction.",
      model:
        "Genre is the French word for kind, related to gender and genus: a form, type or variety of literature, and in ordinary use a particular type of subject matter. The disparaging sense of genre fiction is recent and commercial. It means fiction that is like other fiction, written to a formula, the branded category fiction of publishers such as Harlequin or Mills and Boon, whose rules make the writer a servant of editors and marketing rather than a self-directed creator, addressing an audience imagined as inattentive and impatient with the unexpected. Literary or mainstream fiction is assumed to be the opposite: non-generic, the product of a unique imaginative act. That assumption is seldom true. Mainstream fiction contains unbranded genres and sub-genres: the novel of middle-class marriage, the sensitive study of adolescence, the upmarket historical, magical realism, the experimental novel. What actually separates the two is whether the conventions are the end or the vehicle. In writing that aspires to art, features of content are never ends in themselves: Ishiguro's Never Let Me Go is science fiction in all but name, but the cloning is a metaphor of human destiny, not a commentary on biotechnology. Transcendence is a real phenomenon, though publishing in a non-genre jacket helps.",
      keyPoints: [
        "Genre means kind: a form, type or variety, and in common use a type of subject matter.",
        "Genre fiction in the disparaging sense is formula fiction, branded category fiction with publisher rules.",
        "Literary fiction is assumed non-generic but contains many unbranded genres and sub-genres.",
        "The real difference: conventions as an end in themselves versus conventions as a vehicle for something else.",
        "Transcendence is real (Ishiguro's Never Let Me Go) and partly a matter of packaging.",
      ],
    },
    {
      chapter: "Chapter Three",
      prompt:
        "Define the following terms and explain their significance in fiction: protagonist, antagonist, anti-hero, archetype, stereotype.",
      model:
        "The protagonist is the main character, the hero or heroine, whose wants organise the story and whose fate the reader follows. The antagonist is the main opponent, the villain, who blocks or opposes the protagonist, and the clash between them is the engine of plot. An anti-hero is a protagonist who does not fit the usual image of the hero: where the traditional hero or heroine is undoubtedly morally good, the anti-hero is bad, flawed or morally ambiguous. He matters because he makes the reader's sympathy work against the reader's judgement, which is closer to how people actually are. An archetype, in Jung's sense, is a symbolic representation of an aspect of the psyche, part of the collective unconscious and surfacing in religions, art, dreams and creative process: the anima and animus, the shadow, the persona, the Self, and figures such as the Wise Old Man or the Trickster. Archetypal characters are powerful and can carry a story's depth. A stereotype is the clichéd, predictable, one-dimensional character used as shorthand, and it has limited potential, is uninteresting, and often demeans a group of people. Archetypes can be used with great effect; stereotypes should be avoided.",
      keyPoints: [
        "Protagonist: the main character, hero or heroine.",
        "Antagonist: the main opponent or villain, the source of the central conflict.",
        "Anti-hero: a protagonist who is flawed, bad or morally ambiguous rather than morally good.",
        "Archetype: a symbolic psychic pattern in Jung's sense, powerful and usable.",
        "Stereotype: clichéd, predictable, one-dimensional shorthand, to be avoided.",
      ],
    },
    {
      chapter: "Chapter Three",
      prompt:
        "How does the process of creating a character differ when writing autobiography, biography and fiction?",
      model:
        "All three borrow from life, but the obligation differs. In autobiography you draw on yourself: the material is given, so the work is selection, shaping and honesty about which self is on the page. In biography you write about another real person: the facts constrain you, and you may not invent what cannot be known, yet you still need the techniques of fiction, scene, dialogue, pace and a controlling point of view, to make a life readable rather than a record. In fiction a real person is often the basis, but you then change and adapt his characteristics for the story you are writing: invention is licensed, and the test is conviction rather than accuracy. Two other routes apply to all three. A character may come to you unbidden, arriving fully formed and known inside out, perhaps because you are tapping into unknown parts of your own personality. Or you may need a particular character to fill a role and build him consciously, deciding what he looks like, his background and how he behaves. In every case the character needs both depth and surface to be convincing.",
      keyPoints: [
        "Autobiography: the self is the material; selection and honesty about which self is shown.",
        "Biography: facts constrain and invention is not allowed, but the techniques of fiction are still needed.",
        "Fiction: a real person may be the basis, then adapted for the story; the test is conviction, not accuracy.",
        "The other two routes: a character arriving unbidden and fully formed, or one built consciously to fill a role.",
        "All characters need depth and surface to be convincing.",
      ],
    },
    {
      chapter: "Chapter Three",
      prompt:
        "Describe the three main sources of characters discussed in the chapter: borrowed from life, emerging unbidden, created consciously.",
      model:
        "The first source is life. In autobiography the writer draws on himself, and in biography on another real person, where the facts constrain him and the fictional techniques of scene, dialogue and selection are still needed to make a life readable; in fiction a real person is often the basis, and his characteristics are then changed and adapted for the story being written. The second source is that a character comes to the writer unbidden: he springs to mind and takes on vivid shape, sometimes arriving fully formed and known inside out without any conscious creation, perhaps because the writer is tapping into unknown aspects of his own personality. The third is conscious construction: the writer needs a particular character to fill a role, finds that he stubbornly refuses to come to life, and builds him deliberately, deciding what he looks like, his background and how he behaves. Whichever route is used, the chapter adds that listing a character's characteristics helps, his personal, social and family details and a history, because a character written from a position of knowledge comes across as more fully fleshed even when the reader is never told every quirk.",
      keyPoints: [
        "Borrowed from life: the self in autobiography, another real person in biography, a real person adapted for the story in fiction.",
        "A character who comes unbidden, fully formed, perhaps from unknown parts of the writer's own personality.",
        "A character built consciously to fill a role: appearance, background and behaviour decided deliberately.",
        "Detailing personal, social and family facts, and inventing a history.",
        "Writing from a position of knowledge makes the character convincing even when the details are not told.",
      ],
    },
  ],
};
