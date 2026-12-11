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
  note: "Essay answers only, in the shape of the paper: pick any seven of these questions and give each answer the length it deserves. Every answer is checked against a model answer, and nothing you type here is saved.",
  essayIntro:
    "Answer any seven of these questions. The questions at the end of each chapter are the ones to know; write your answer, then check it, then read the model answer and compare. A long question deserves a long answer, a short one a short answer.",
  trueFalse: [],
  choices: [],
  essayPool: [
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
      chapter: "Dialogue and point of view",
      prompt:
        "What are the main functions of dialogue in creative writing, according to the chapter?",
      model:
        "Dialogue works on several levels at once. It is one of the main ways of revealing character directly: a character's choice of words, his vocabulary, his verbal tics and his accent tell the reader who he is, and where the writing is inside a character's head, dialogue can show the gap between what he says and what he thinks. It carries information the reader needs, the past, other people, the way the world works, without a lecture, because it arrives as exchange. It creates and sustains conflict: characters talk at cross purposes, press and withhold, and the scene moves forward on what is said and refused. It establishes relationships and the social world, since register and idiom show class, education, power and intimacy. It can be action in itself, a scene in which something happens rather than is reported. And it controls pace: short exchanges quicken a scene, long speeches slow it down. Because it is speech, it also gives the book its audible voice, the sound the reader hears. Its craft demands are accuracy of register and restraint: vocabulary appropriate to the character, mannerisms used sparingly.",
      keyPoints: [
        "Reveals character directly through word choice, vocabulary, verbal mannerisms and accent.",
        "Shows the gap between what a character says and what he thinks.",
        "Carries necessary information as exchange rather than exposition.",
        "Creates conflict and moves the scene; establishes relationships, class and power through register.",
        "Controls pace, and gives the text its audible voice; mannerisms must not be overdone.",
      ],
    },
    {
      chapter: "Dialogue and point of view",
      prompt:
        "Compare the first-person and third-person limited voices. What are the key emotional and technical differences between them?",
      model:
        "Both voices stay inside a single consciousness, and that is why they are often confused. First person says I: the narrator is a character in the story, so everything reaches the reader through his knowledge, his vocabulary and his bias. Emotionally that is the closest the novel comes to a voice, and it produces intimacy and confession, but it also produces unreliability and a hard limit: he cannot report what he does not know, cannot describe his own face, and cannot tell us what another character is thinking. Third person limited says he or she while staying inside one character's head. The narrator is outside, but the knowledge remains the character's, which keeps a little distance and gives the writer room to describe the character from outside as others might see him, and to move the centre of consciousness between chapters or scenes without breaking the book's frame. The emotional difference follows from that: first person makes the reader a confidant, third person limited makes the reader a close observer. Technically, first person ties the style of the book to the narrator's voice and constrains information most tightly; third person limited lets the prose keep the author's own style.",
      keyPoints: [
        "Both are confined to one consciousness, but the grammar differs: I versus he or she.",
        "First person: the narrator is a character, which gives intimacy and unreliability and a strict limit on information.",
        "Third person limited: an outside narrator inside one head, which keeps some distance and can describe the character from outside.",
        "Third person limited can shift the centre of consciousness more easily.",
        "Emotional effect: first person makes the reader a confidant, third person limited a close observer.",
      ],
    },
    {
      chapter: "Dialogue and point of view",
      prompt:
        "Examine the omniscient narrator. What challenges does this perspective present for modern writers, and why might it appear \"old-fashioned\"?",
      model:
        "The omniscient narrator knows everything: the past and the future, the thoughts of every character, and the meaning of what happens. He can also comment, judge and address the reader directly, as Fielding does throughout Tom Jones. The gain is range and authority: whole societies, long stretches of time, a world seen from above and understood. The challenges are real. Omniscience claims to know other minds, and that claim sits awkwardly with a culture that doubts anyone's authority to speak for other people. A narrator who already knows the ending can drain suspense, and one who explains what events mean slides easily into telling the reader what to think instead of letting a scene do the work. It also demands a consistent, audible narrative personality, which many modern writers do not want to sustain. It looks old-fashioned because it is the voice of the eighteenth- and nineteenth-century novel, the confident narrator of Fielding, Dickens and Eliot, and because modern fiction since Flaubert and James has preferred to withdraw the narrator and let a character's consciousness carry the story. It can still be used, but knowingly: broken up, made ironic, or handed to an unreliable voice.",
      keyPoints: [
        "The omniscient narrator knows all minds, all times and the meaning of events, and may comment or address the reader (Fielding).",
        "Gains: range, authority, a whole world seen from above.",
        "Challenges: the claim to know other minds, loss of suspense, sliding into telling, the demand for a strong narrative personality.",
        "Reads old-fashioned as the voice of the eighteenth- and nineteenth-century novel.",
        "Modern fiction since Flaubert and James withdraws the narrator and stays with a character's consciousness.",
      ],
    },
  ],
};
