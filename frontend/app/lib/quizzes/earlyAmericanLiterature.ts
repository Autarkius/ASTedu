import type { Quiz } from "./types";

// Question bank for the early American literature subject, built on the nine
// answers the course covers and on the shape of the EN312 paper: answer every
// question, no choosing.
//
// Section one defines terms, the way the paper's first question does.
// Section two comments on a passage from a set text, the paper's heaviest
// question. Section three is the short answer on a set text, the paper's last
// question. Every question carries a model answer and the points the grader
// checks against.
export const earlyAmericanLiteratureQuiz: Quiz = {
  subject: "الأدب الأمريكي المبكر",
  cardTitle: "امتحان تدريبي على المنهج",
  title: "Practice exam: Early American Literature",
  note: "Answer every question, in the shape of the paper: define the terms, comment on the passage in a full essay, then give a short answer to each of the last questions. Every question comes with a model answer and is checked against its key points. Nothing you type here is saved.",
  trueFalse: [],
  choices: [],
  sections: [
    {
      eyebrow: "Section one",
      title: "Define the following",
      intro:
        "Define each term in three or four sentences. A definition that only names the term earns nothing, so say what it means and where it does its work in the reading. Every term below is used in the course material itself.",
      items: [
        {
          prompt: "The Puritan plain style.",
          model:
            "The plain style is the writing the Puritans of colonial America preferred, and the book defines it by what it removes: a style that lacked embellishment or ornamentation and strove for simplicity and accessibility to the average person. It eschewed classical allusions, it was didactic, intended to teach a lesson, rather than entertaining, and it showed limited variation in syntactical structures. Its figures came from the Bible or from everyday experience rather than from Greek and Roman literature.\n\nWilliam Bradford states the method himself in the opening of Of Plymouth Plantation, promising to begine at ye very roote & rise of the same and to endevor to manefest in a plaine stile, with singuler regard unto ye simple trueth in all things. The book sets the style against the more ornate style of European writers like William Shakespeare, where ornate writing aims to display skill while plain style is didactic, and it notes that the same taste appeared outside writing, in the narrow colour range of Puritan clothing.",
          keyPoints: [
            "The writing style of colonial Puritan America, defined by what it removes.",
            "Lacked embellishment or ornamentation, and strove for simplicity and accessibility to the average person.",
            "Eschewed classical allusions, and drew its figures from the Bible or everyday experience.",
            "Didactic, intended to teach a lesson, rather than entertaining.",
            "Limited variation in syntactical structures.",
            "Bradford states it in his own words at the start of Of Plymouth Plantation: plain style, with regard to the simple truth in all things.",
            "Set against the ornate style of European writers like Shakespeare.",
          ],
        },
        {
          prompt: "Typology.",
          model:
            "Typology is the Puritan way of reading, and the book defines it as the belief that all of human history and experience is part of a larger pattern of meanings that communicate God's will. The Bible was its first source, since the Puritans held it to be the most direct expression of God's will and read it for figures that prefigured later events.\n\nBradford applies it to the settlement itself. In his history Satan has always fought the Saincts, first by bloody death and cruell torments and then by errours, heresies, and wounderful dissentions, so the quarrels of his own day take their place in a war that began before them. The profane young seaman who curses the sick passengers is smitten with a grievous disease and becomes the first thrown overboard, and Bradford writes that his curses light on his own head. Squanto is a spetiall instrument sent of God for their good. In each case an event stops being an accident and becomes evidence of design, which is what typology does.",
          keyPoints: [
            "The Puritan belief that all of human history and experience is part of a larger pattern of meanings that communicate God's will.",
            "The Bible is its first source, read as the most direct expression of God's will.",
            "Bradford applies it: Satan has always fought the saints, by torments and then by errors, heresies and dissentions.",
            "The profane seaman is smitten and becomes the first thrown overboard: his curses light on his own head.",
            "Squanto is a special instrument sent of God for their good.",
            "It turns events into evidence of divine design rather than accident.",
          ],
        },
        {
          prompt: "Predestination.",
          model:
            "Predestination is the doctrine that follows from Calvinism, the theology the Puritans subscribed to. Calvinism held that mankind was born depraved as a result of Adam's original sin, and that only God's intervention could save people from the damnation they deserved. Salvation came through unconditional election, which could not be earned through good behaviour and was limited to a relatively small number of people.\n\nPredestination is the eternal decree of God, by which He hath determined in Himself what He would have to become of every individual of mankind. The practical consequence the book stresses is a strange one: since the decree is fixed and hidden, one should always behave piously because one did not know one's destined outcome. The doctrine therefore does not free the Puritan from conduct; it makes conduct a duty without a guarantee.",
          keyPoints: [
            "A doctrine of Calvinism, the theology the Puritans followed.",
            "Mankind born depraved through Adam's original sin, and only God's intervention could save people.",
            "Salvation through unconditional election, which could not be earned through good behaviour.",
            "Election is limited to a relatively small number of people.",
            "Defined as the eternal decree of God determining what would become of every individual.",
            "Practical result: one should always behave piously because one did not know one's destined outcome.",
          ],
        },
        {
          prompt: "The Earth Diver pattern.",
          model:
            "The Earth Diver is one of the two patterns the book explains in Native American creation stories, the other being the Emergence pattern. In Earth Diver stories a woman falls from a sky world into a watery world, and animals make dry land for her to live on. The book uses the Haudenosaunee Creation Story to define it: deep water covers the earth, a woman falls from the sky, huge ducks gather in council to break her fall, and a giant tortoise holds her while his growing body becomes an island.\n\nBecause the Seneca were one of the five tribes of that confederacy, the Origin of Folk Stories comes from the same oral world and can be compared with it directly. The Pima story answers the pattern point by point but follows neither pattern exactly, since its creator works alone in the dark and makes land from his own sweat rather than receiving it from a diving animal.",
          keyPoints: [
            "One of two patterns the book gives for Native American creation stories, with the Emergence pattern.",
            "A woman falls from a sky world into a watery world, and animals make dry land.",
            "The Haudenosaunee Creation Story is the book's example: ducks gather in council to break her fall, and the tortoise's growing body becomes an island.",
            "The Seneca belonged to that confederacy, so their folk stories come from the same oral world.",
            "The Pima story answers the pattern point by point but follows neither pattern exactly, since its creator works alone.",
          ],
        },
        {
          prompt: "The Revolutionary Period.",
          model:
            "The American eighteenth century is often called the Revolutionary or Early National period, because it coincided with the establishment of the soon-to-be United States. It was a century punctuated by warfare and nation building. The first major war was the French and Indian War, which began in 1754 with territorial disputes over the upper Ohio River Valley. Resentment peaked with the so-called Intolerable Acts of 1774, and the Battles of Lexington and Concord in April 1775 initiated the American Revolutionary War. The Constitution was later drafted and the Bill of Rights added, and both were finally ratified by the last state in 1790.\n\nFor the course the period matters twice: it is the world Phillis Wheatley's poetry belongs to, and it is the period in which the argument over slavery hardened, since the use of enslaved Africans grew through the seventeenth century even as the New England colonies were the first to codify slavery, in Massachusetts in 1641, and the first to forbid it, in Rhode Island in 1652.",
          keyPoints: [
            "The American eighteenth century, also called the Early National period, coinciding with the founding of the United States.",
            "A century punctuated by warfare and nation building.",
            "French and Indian War began in 1754 over the upper Ohio River Valley.",
            "Resentment peaked with the Intolerable Acts of 1774; Lexington and Concord in April 1775 began the Revolutionary War.",
            "Constitution drafted and Bill of Rights added, both ratified by the last state in 1790.",
            "It is the world of Wheatley's poetry, and the period in which the argument over slavery hardened.",
          ],
        },
        {
          prompt: "Regionalism.",
          model:
            "Regionalism is the name the introduction to the Literature of the New Nation gives to the way American writers made their work American. The period's problem was that much of America's cultural understanding was shaped by the art and literature of Europe, and that a new American writer competed with English authors who were already famous. The answer was not to reject Europe but to naturalize it, which is what Washington Irving does when he takes German folk tales and fills them with American place and American scenery in The Sketch Book of Geoffrey Crayon, Gent.\n\nRegionalism is the general form of that answer: a writer could be American by being local, by writing about a particular village, river or forest instead of an imaginary European scene. The book adds that regionalism is something that continues throughout America's literature, extending even to today, so the term names both a solution to a problem of the 1790s and a habit that outlasted it.",
          keyPoints: [
            "The way writers of the new nation made their work American: being American by being local.",
            "Writing about a particular village, river or forest instead of an imaginary European scene.",
            "It answers the period's problem that American culture was shaped by Europe and competed with famous English authors.",
            "The method is to naturalize a European form: Irving takes German folk tales and fills them with American place and scenery.",
            "The book says regionalism continues throughout America's literature, extending to today.",
          ],
        },
        {
          prompt: "The heroic couplet.",
          model:
            "The heroic couplet is the verse form Phillis Wheatley learned from Alexander Pope, whom the book calls the master of the heroic couplet. It is built in pairs of rhyming lines, and Wheatley responds to Pope above all other English writers, along with Milton.\n\nTo Maecenas shows the form openly, in pairs such as shade and play'd, and same and flame, and the poem is filled with names from the classical world, Homer, Virgil, the Muses, Helicon, Parnassus and Maecenas himself. To the University of Cambridge, in New England is a verse address in heroic couplets to the students of Harvard College, and there the couplets carry an exhortation: the students must improve their privileges while they stay and suppress the deadly serpent in its egg, and the turn of the argument falls into a single pair of lines, Ye blooming plants of human race divine, / An Ethiop tells you 'tis your greatest foe. The form matters to the argument of the course, because an enslaved African woman in Boston writes in the metre of the oldest poetry of Europe and asks for a place in it.",
          keyPoints: [
            "Pairs of rhyming lines, the form Alexander Pope was master of.",
            "Wheatley responds especially to Pope, and to Milton, in her reading.",
            "To Maecenas is built in pairs of rhyming lines, as in shade and play'd, same and flame.",
            "To the University of Cambridge, in New England is a verse address in heroic couplets to Harvard students.",
            "To the University of Cambridge, in New England is a verse address in heroic couplets to Harvard students, carrying an exhortation and turning on the couplet An Ethiop tells you 'tis your greatest foe.",
            "The borrowed form lets an enslaved African woman in Boston speak in the language of the oldest poetry of Europe and ask for a place in it.",
          ],
        },
      ],
    },
    {
      eyebrow: "Section two",
      title: "Comment on the passage",
      intro:
        "This is the heaviest question on the paper, so answer it as a full essay: place the passage, work through it line by line in your own words, then say what the poem is doing with the language it borrows. Quote only the words you actually use.",
      items: [
        {
          prompt:
            "Comment on the following lines from \"On Being Brought from Africa to America\" by Phillis Wheatley:\n\n'Twas mercy brought me from my Pagan land,\nTaught my benighted soul to understand\nThat there's a God, that there's a Saviour too:\nOnce I redemption neither sought nor knew.\nSome view our sable race with scornful eye,\n'Their colour is a diabolic die.'\nRemember, Christians, Negroes, black as Cain,\nMay be refin'd, and join th' angelic train.",
          model:
            "The passage is the whole of \"On Being Brought from Africa to America\", one of the poems in Wheatley's Poems on Various Subjects, Religious and Moral, published in London in 1773, the year she was freed. It runs to eight lines in four rhyming pairs, and the shape of the couplets is the argument: the poem turns exactly where the pairs turn, after the fourth line.\n\nThe first half is a private statement of thanks. 'Twas mercy brought me from my Pagan land, the speaker says, and that mercy taught my benighted soul to understand that there's a God, that there's a Saviour too, whereas once she redemption neither sought nor knew. Every word here is doing work. Mercy renames the crossing of the Atlantic, which was a capture, as a gift, and it renames her African past as a Pagan land and her own mind as a benighted soul, dark before it was lit. The vocabulary is the vocabulary of Christian conversion, and the book notes that it is spoken in the first person, calmly, without anger. A reader who stops at this point hears a grateful convert and nothing else.\n\nThe turn comes outward in line five, and its grammar changes with it. Some view our sable race with scornful eye, the speaker reports, and then the poem prints the insult inside quotation marks: 'Their colour is a diabolic die.' The marks matter more than anything else in the passage. They mean the slander is a quoted voice and not the poem's own view, so the reader is made to hear the contempt and to hear it as somebody else's speech. Diabolic die carries the whole charge of it: blackness read as the devil's colouring, a stain rather than a skin, and the word die also carries the sense of a dye that will not wash out.\n\nThe answer is a command, and it is aimed at the people who hold the dye in their hands. Remember, Christians, Negroes, black as Cain, the speaker says, then May be refin'd, and join th' angelic train. Three things happen at once. The line names the audience first, Christians, and the subject second, Negroes, so the two stand in one sentence and the distance between them has to be argued rather than assumed. Black as Cain takes the strongest biblical warrant for blackness as a curse and answers it inside scripture, since Cain's mark was God's mark and not a sentence of exclusion from salvation. Refin'd is the word of purification, and it answers a dye with refining, a stain with a process that removes stains. And th' angelic train ends the poem inside the company of the saved, which is precisely the place the quoted voice had denied.\n\nWhat the passage argues, then, is not that slavery was kind. It is that the terms on which black people were excluded from the Christian community do not survive their own logic: the religion that the scornful claim for themselves is the religion that commands their welcome. The book's introduction adds the reason this needs saying carefully. Her poetry was once deemed unoriginal, as giving little sense of Africa, her race, or her life as a slave, and the book says that reading attests to Wheatley's strategic success in opposing prevalent views of women, blacks and slaves during her era. The calm of these eight lines is the strategy. A poem that had spoken in anger could be dismissed as the complaint of a slave; a poem that speaks in the Christians' own vocabulary, and turns it against them, cannot be answered in kind. The same phrase, our sable race, appears in \"To Maecenas\", where it sits inside a question about partial grace and about Terence, an African writer of the classical world, and in the Cambridge poem the same claim is compressed into one line, An Ethiop tells you 'tis your greatest foe. Across the three poems Wheatley uses her position to speak with authority; here the language she borrows is Christian mercy, and she hands it back with a command in it.",
          keyPoints: [
            "The passage is all eight lines of \"On Being Brought from Africa to America\", from Poems on Various Subjects, Religious and Moral, London, 1773, the year Wheatley was freed.",
            "It is built in four pairs of rhyming lines, and the poem turns exactly where the pairs turn, after line four.",
            "The first four lines are a personal statement of thanks: 'Twas mercy brought me from my Pagan land.",
            "Mercy renames the capture as a gift, and Africa becomes a Pagan land and her mind a benighted soul.",
            "The vocabulary is the vocabulary of Christian conversion, in the first person, calm and without anger.",
            "The poem turns outward in line five: Some view our sable race with scornful eye.",
            "The insult is printed in quotation marks, so it is a quoted voice and not the poem's own view.",
            "Diabolic die reads blackness as the devil's colouring, a stain rather than a skin.",
            "The answer is a command: Remember, Christians, Negroes, black as Cain, which names audience and subject in one sentence.",
            "Black as Cain takes the biblical warrant for the curse and answers it inside scripture, and refin'd is the word of purification answering a dye.",
            "Join th' angelic train ends the poem inside the company of the saved, which the quoted voice had denied.",
            "The book notes her poetry was once called unoriginal and that the reading attests to her strategic success against prevalent views of women, blacks and slaves.",
          ],
        },
      ],
    },
    {
      eyebrow: "Section three",
      title: "Short answers",
      intro:
        "Give a short answer to each question. A list is what is asked for, so number the points and keep each one to a sentence or two, with the words of the text where you have them.",
      items: [
        {
          prompt:
            "List the customs the voice sets for the telling of stories in \"Origin of Folk Stories\" (Seneca), and say what that story explains that the Haudenosaunee Creation Story does not.",
          model:
            "1. The gift comes first. On the first night the voice says, Give me some tobacco, and when Gaqka throws it over the cliff the voice says, Now I will tell you a story. Then it fixes the practice: It shall be the custom here after to present me with a small gift for my stories.\n\n2. The listeners answer as they listen. The voice teaches Gaqka to answer Nio when a story is announced, and Hen while it is told.\n\n3. The ending has its own words. The teller waits for Da'neho nigaga'is, which the book translates as So thus finished is the length of my story.\n\n4. The tale is kept as a trophy. The woman he marries gives him a pouch to hold a trophy for every tale.\n\n5. What the story explains is a cultural practice, not the physical world: why people give tobacco, why listeners answer Nio and Hen, and why legends exist. The Haudenosaunee Creation Story explains the physical world instead, since deep water covers the earth, a woman falls from the sky, huge ducks gather in council to break her fall, and a giant tortoise holds her while his growing body becomes an island.\n\n6. The two belong to the same oral world, because the Seneca were one of the five tribes of that confederacy, and the book says such accounts show the different ways in which cultures explain themselves to themselves.",
          keyPoints: [
            "The voice asks for tobacco, and sets the custom of a small gift for its stories.",
            "The listeners answer Nio when a story is announced and Hen while it is told.",
            "The ending is Da'neho nigaga'is, So thus finished is the length of my story.",
            "The wife gives Gaqka a pouch for a trophy for every tale.",
            "It explains a cultural practice, why people give tobacco, why listeners answer, and why legends exist.",
            "The Creation Story explains the physical world instead: deep water, a woman falling, ducks breaking her fall, a tortoise whose body becomes an island.",
            "The Seneca were one of the five tribes, so both come from the same oral world, showing the different ways cultures explain themselves to themselves.",
          ],
        },
        {
          prompt:
            "List the purposes of William Bradford's Of Plymouth Plantation, regarding the settlement at Plymouth.",
          model:
            "1. To record the settlement from its beginning, in his own declared method: he promises to begine at ye very roote & rise of ye same and to endevor to manefest in a plaine stile, with singuler regard unto ye simple trueth in all things. The sentence is both a purpose and an example of the style it describes.\n\n2. To answer the growth of Non-Separatist settlers, whom he saw as competing with the Separatists. He started the chronicle largely in response to them, so the book is an argument about who the colony belongs to as much as a record of what happened in it.\n\n3. To read the whole enterprise as proof of God's design. Satan has always fought the Saincts; the profane young seaman who curses the sick is smitten and becomes the first thrown overboard, his curses lighting on his own head; the pilgrims fall on their knees and bless the God of heaven when they reach land; Squanto is a spetiall instrument sent of God for their good.\n\n4. To set down the Mayflower Compact as the colony's foundation, printed in full in the history as the first foundation of their govermente, which matches his holding to its democratic principles as governor.\n\n5. To record the landing and the first Thanksgiving, the events for which the book is read.\n\n6. To warn. The history ends in worry rather than triumph: as their stocks grow the people scatter, and the church must also be devided, which Bradford fears will be ye ruine of New-England.",
          keyPoints: [
            "To begin at the very root and rise of the settlement, and to write in a plain style with regard to the simple truth in all things.",
            "To answer the growth of Non-Separatist settlers, whom Bradford saw as competing with the Separatists.",
            "To read the settlement as proof of God's design, in the manner of typology.",
            "To set down the Mayflower Compact as the first foundation of their government.",
            "To record the landing and the first Thanksgiving.",
            "To warn that scattering and division will be the ruin of New England.",
          ],
        },
        {
          prompt:
            "List what Wheatley asks of the Muses and what she asks of Maecenas in \"To Maecenas\".",
          model:
            "1. She opens with the patron himself. Maecenas, you, beneath the myrtle shade, reads o'er what poets sung, and shepherds play'd, and she says his soul possesses the sacred flame.\n\n2. She follows Homer, in whom Celestial Gods in mortal forms appear, and she feels the poem in her own body: A deep felt horror thrills through all my veins.\n\n3. She turns to Virgil, Great Maro's strain in heav'nly numbers flows, and wishes she could rival thine and Virgil's page.\n\n4. Then the poem turns at its centre: But here I sit, and mourn a grov'ling mind, That fain would mount, and ride upon the wind. The music fails: The fault'ring music dies upon my tongue.\n\n5. From that low point she remembers Terence, who, as the book's note says, was an African by birth, and the memory changes the question she asks. She asks the Muses why this partial grace was given To one alone of Afric's sable race.\n\n6. What she asks of Maecenas comes at the very end: Then grant, Maecenas, thy paternal rays, Hear me propitious, and defend my lays.\n\n7. So the poem is a request for protection, made in the borrowed voice of classical poetry, and at the same time a quiet claim that an African poet can stand in that line.",
          keyPoints: [
            "She opens with Maecenas as the patron of poets, reading what poets sung beneath the myrtle shade, and says his soul possesses the sacred flame.",
            "She follows Homer, where celestial gods appear in mortal forms, and feels a deep felt horror thrill through all her veins.",
            "She turns to Virgil, whose strain flows in heav'nly numbers, and wishes she could rival his page.",
            "The turn at the centre: she mourns a grov'ling mind, and the fault'ring music dies upon her tongue.",
            "She remembers Terence, an African by birth, and asks the Muses why partial grace was given to one alone of Afric's sable race.",
            "What she asks of Maecenas is protection: grant thy paternal rays, hear me propitious, and defend my lays.",
            "The poem is a request for protection in the borrowed voice of classical poetry, and a quiet claim that an African poet can stand in that line.",
          ],
        },
        {
          prompt:
            "List the ways Judith Sargent Murray attacked the assumption that women are inferior, and what she said when she put the mask of Vigilius aside.",
          model:
            "1. She used logic, scientific method and wit. The book puts her method in one sentence: with logic, scientific method and wit, Murray targeted societal constructs that both assumed and imposed on women their inferiority, adversely affecting their spiritual and mental well-being. Logic means argument rather than complaint, scientific method means observation and proof, the language of the new nation's educated men, and wit means she could make her opponents ridiculous as well as wrong.\n\n2. She aimed at constructs, not at men. Her target was the assumptions a society builds and then treats as nature, which is why her case is not a quarrel between the sexes.\n\n3. She made the case moral by naming the damage. Because these constructs injure women's spiritual and mental well-being, the wrong is not a matter of manners but of harm.\n\n4. She argued for equal education as the remedy, the means of correcting the wrongs she described.\n\n5. She argued from her universalist faith that women should hold themselves in reverence. Religion becomes a reason for self-respect rather than for silence, since a woman who is reverent toward herself will not accept a doctrine of her own inferiority.\n\n6. She published as Vigilius, or the Gleaner, a male pseudonym, and tested her readers with it. At the end of The Gleaner, in 1798, she put the pseudonym aside and presented her true self, explaining her deception as due to her doubts of her works being taken seriously if known from the start as written by a woman. That confession is the sharpest argument in the book, because the pseudonym proves the prejudice it was meant to escape. The Gleaner was also her most profitable work, which shows the argument found readers.",
          keyPoints: [
            "With logic, scientific method and wit, she targeted societal constructs that assumed and imposed women's inferiority.",
            "Her target was constructs, the assumptions a society builds and then treats as nature, not men.",
            "She named the damage: the constructs adversely affected women's spiritual and mental well-being, which makes the case moral.",
            "Equal education was her remedy, the means of correcting the wrongs.",
            "Her universalist faith made reverence for oneself a duty, so religion became a reason for self-respect rather than silence.",
            "She published as Vigilius, or the Gleaner, a male pseudonym that tested her readers.",
            "At the end of The Gleaner (1798) she set the mask aside and presented her true self.",
            "She explained the deception as doubt that her work would be taken seriously if known to be a woman's, which proves the prejudice the pseudonym escaped.",
            "The Gleaner was her most profitable work, evidence that the argument found readers.",
          ],
        },
      ],
    },
  ],
};
