import type { Quiz } from "./types";

// Question bank for the Latin subject, built from the course notes and shaped
// like the course's own assessments: choose the correct answer, true or false,
// change a form to the other number in the same case, and give a requested
// verb form. Instructions are in English and the Latin stays in Latin.
export const latinQuiz: Quiz = {
  subject: "لغة لاتينية",
  cardTitle: "اختبار تدريبي على المنهج",
  title: "Practice exam: Latin",
  note: "Every question comes from the course material. Each answer is checked as you give it, with the reason shown.",
  trueFalse: [
    {
      prompt: "Ager is a noun from the second declension in the accusative case, singular.",
      answer: false,
      reason: "Ager is nominative singular. The accusative is agrum."
    },
    {
      prompt: "Regnum is a noun from the second declension in the nominative case, singular.",
      answer: true,
      reason: "Neuter nouns of the second declension end in -um in the nominative singular."
    },
    {
      prompt: "Puero is a noun from the second declension in the nominative case, singular.",
      answer: false,
      reason: "Puero is dative or ablative singular. The nominative is puer."
    },
    {
      prompt: "The imperfect indicative active of monere with the third person singular is monebat.",
      answer: true,
      reason: "Stem mone- plus the imperfect sign -ba- plus -t gives monebat."
    },
    {
      prompt: "Nigrorum is an adjective of the first class in the genitive case, plural.",
      answer: true,
      reason: "The genitive plural of niger, nigra, nigrum is nigrorum for the masculine and neuter."
    },
    {
      prompt: "Dominarum is a noun from the first declension in the accusative case, plural.",
      answer: false,
      reason: "Dominarum is genitive plural. The accusative plural is dominas."
    },
    {
      prompt: "The tense of the verb oppugnaverunt is the present indicative active.",
      answer: false,
      reason: "The -v- and the ending -erunt mark the perfect. The present is oppugnant."
    },
    {
      prompt: "Regna is a noun from the second declension in the accusative case, plural.",
      answer: true,
      reason: "Regna is neuter, and neuter nominative and accusative plural are the same form."
    },
    {
      prompt: "The tense of the verb laudaverat is the pluperfect indicative active.",
      answer: true,
      reason: "The perfect stem laudav- plus -era- plus the ending gives the pluperfect."
    },
    {
      prompt: "Agricolarum is a noun from the first declension in the accusative case, plural.",
      answer: false,
      reason: "Agricolarum is genitive plural, the case of possession. The accusative plural is agricolas."
    },
    {
      prompt: "Puer is a noun from the second declension in the accusative case, singular.",
      answer: false,
      reason: "Puer is nominative singular. The accusative is puerum."
    },
    {
      prompt: "Agro is a noun from the second declension in the nominative case, singular.",
      answer: false,
      reason: "Agro is dative or ablative singular. The nominative is ager."
    },
    {
      prompt: "Bonae is an adjective of the first class in the nominative case, singular.",
      answer: false,
      reason: "The feminine nominative singular is bona. Bonae is genitive or dative singular, or nominative plural."
    },
    {
      prompt: "Domini is a noun from the second declension in the nominative case, singular.",
      answer: false,
      reason: "The nominative singular is dominus. Domini is genitive singular or nominative plural."
    },
    {
      prompt: "The tense of the verb necavit is the perfect indicative active.",
      answer: true,
      reason: "The perfect stem necav- plus -it gives the third person singular perfect."
    },
    {
      prompt: "The tense of the verb monemus is the future indicative active.",
      answer: false,
      reason: "Monemus is present. The future is monebimus."
    },
    {
      prompt: "Nautae is a noun from the first declension in the dative case, plural.",
      answer: false,
      reason: "The dative plural is nautis. Nautae is genitive singular, dative singular or nominative plural."
    },
    {
      prompt: "Domine is a noun from the second declension in the vocative case, singular.",
      answer: true,
      reason: "Nouns in -us of the second declension make the vocative in -e, as domine."
    },
    {
      prompt: "The genitive plural of a third declension noun ends in -um.",
      answer: true,
      reason: "Regum, hominum, uxorum and nominum all take -um, not -arum or -orum."
    },
    {
      prompt: "In every declension a neuter noun has the same form in the nominative and the accusative.",
      answer: true,
      reason: "That is one of the two rules for all neuter nouns; the other is the plural in -a."
    },
    {
      prompt: "An adjective agrees with its noun in case, number and gender, so the endings always look the same.",
      answer: false,
      reason: "Agreement is in case, number and gender, but the endings can differ, as in nauta bonus."
    },
    {
      prompt: "The perfect stem of regere is rex-.",
      answer: true,
      reason: "The root reg- plus -s- gives rex-, so the perfect is rexi."
    },
    {
      prompt: "The infinitive of the second conjugation ends in -ere with a short e.",
      answer: false,
      reason: "The second conjugation keeps a long e: monere. Regere, with a short e, is third."
    },
    {
      prompt: "The future of the third conjugation takes -bo and -bi- like the first two.",
      answer: false,
      reason: "The third conjugation future is -am, -es, -et, -emus, -etis, -ent: regam, reges."
    }
  ],
  choices: [
    {
      prompt: "Servi is a noun from the second declension in which case, singular?",
      options: ["accusative", "nominative", "dative", "genitive"],
      answer: 3,
      reason: "The genitive singular of dominus-type nouns is -i. The accusative is servum."
    },
    {
      prompt: "The tense of the verb laudaverant is which tense, indicative active?",
      options: ["present", "pluperfect", "imperfect", "perfect"],
      answer: 1,
      reason: "Laudav- is the perfect stem and -era- is the pluperfect sign."
    },
    {
      prompt: "Agricolarum is a noun from the first declension in which case, plural?",
      options: ["accusative", "nominative", "dative", "genitive"],
      answer: 3,
      reason: "The first declension genitive plural ends in -arum. The accusative plural is agricolas."
    },
    {
      prompt: "Ager is a noun from the second declension in which case, singular?",
      options: ["accusative", "nominative", "dative", "genitive"],
      answer: 1,
      reason: "Nouns in -er are masculine nominative singular, like ager and puer."
    },
    {
      prompt: "Servi dominos bonos …………",
      options: ["necant", "necabant", "necabunt", "amant"],
      answer: 0,
      reason: "The sentence is present: the slaves kill the good masters. Necant is present."
    },
    {
      prompt: "The tense of the verb oppugnaverunt is which tense, indicative active?",
      options: ["present", "pluperfect", "imperfect", "perfect"],
      answer: 3,
      reason: "The perfect stem oppugnav- with the ending -erunt gives the perfect."
    },
    {
      prompt: "Puero is a noun from the second declension in which case, singular?",
      options: ["accusative", "nominative", "dative", "genitive"],
      answer: 2,
      reason: "Puero is dative (or ablative) singular. The dative ending of the second declension is -o."
    },
    {
      prompt: "The future indicative active of the verb amare with the third person singular is …………",
      options: ["amavit", "amabat", "amaverat", "amabit"],
      answer: 3,
      reason: "First conjugation future is stem plus -bi- plus the ending: amabit."
    },
    {
      prompt: "Regna is a noun from the second declension in which case, plural?",
      options: ["ablative", "nominative", "dative", "genitive"],
      answer: 1,
      reason: "Regna is neuter plural, where nominative and accusative share the form. The ablative plural is regnis."
    },
    {
      prompt: "The perfect indicative active of the verb monere with the third person singular is …………",
      options: ["monuit", "monebat", "monuerat", "monebit"],
      answer: 0,
      reason: "The perfect stem is monu-, so the third person singular perfect is monuit."
    },
    {
      prompt: "Romani servos multos in bello …………",
      options: ["portant", "occupant", "amant", "laudant"],
      answer: 1,
      reason: "The Romans capture many slaves in war: occupant fits the sense and the present tense."
    },
    {
      prompt: "The tense of the verb necavit is which tense, indicative active?",
      options: ["present", "pluperfect", "imperfect", "perfect"],
      answer: 3,
      reason: "Necav- is the perfect stem and -it is the third person singular perfect ending."
    },
    {
      prompt: "Domini is a noun from the second declension in which case, singular?",
      options: ["accusative", "nominative", "dative", "genitive"],
      answer: 3,
      reason: "In the singular domini can only be genitive. The nominative singular is dominus."
    },
    {
      prompt: "Bonae is an adjective of the first class in which case, singular?",
      options: ["ablative", "accusative", "nominative", "genitive"],
      answer: 3,
      reason: "The feminine genitive and dative singular are both -ae. The nominative is bona."
    },
    {
      prompt: "Nautae is a noun from the first declension in which case, plural?",
      options: ["accusative", "genitive", "ablative", "nominative"],
      answer: 3,
      reason: "Nautae is nominative plural. The genitive plural is nautarum and the ablative plural nautis."
    },
    {
      prompt: "The tense of the verb monemus is which tense, indicative active?",
      options: ["future", "pluperfect", "imperfect", "present"],
      answer: 3,
      reason: "Monemus is present. The imperfect is monebamus and the future monebimus."
    },
    {
      prompt: "Liber is an adjective of the first class in which case, singular?",
      options: ["ablative", "accusative", "nominative", "genitive"],
      answer: 2,
      reason: "Liber is the masculine nominative singular, like pulcher and niger."
    },
    {
      prompt: "Multi domini servos …………",
      options: ["laborabunt", "laborabant", "laborant", "liberant"],
      answer: 0,
      reason: "The sense is future: many masters will work the slaves. Laborabunt is future."
    },
    {
      prompt: "The tense of the verb portavit is which tense, indicative active?",
      options: ["present", "pluperfect", "imperfect", "perfect"],
      answer: 3,
      reason: "Portav- is the perfect stem, so portavit is perfect."
    },
    {
      prompt: "Liberae is an adjective of the first class in which case, singular?",
      options: ["ablative", "nominative", "accusative", "genitive"],
      answer: 3,
      reason: "The feminine genitive and dative singular are -ae. The nominative singular is libera."
    },
    {
      prompt: "Mensarum is a noun from the first declension in which case, plural?",
      options: ["accusative", "ablative", "dative", "genitive"],
      answer: 3,
      reason: "The first declension genitive plural ends in -arum."
    },
    {
      prompt: "Domine is a noun from the second declension in which case, singular?",
      options: ["accusative", "ablative", "vocative", "genitive"],
      answer: 2,
      reason: "Nouns in -us make the vocative in -e: domine."
    },
    {
      prompt: "Rex, regis: the genitive singular of a third declension noun ends in …………",
      options: ["-ae", "-i", "-is", "-us"],
      answer: 2,
      reason: "The genitive singular in -is is how a third declension noun is recognised."
    },
    {
      prompt: "The nominative plural of nomen, nominis is …………",
      options: ["nomina", "nomen", "nominis", "nominum"],
      answer: 0,
      reason: "Nomen is neuter, and neuter nominative plural ends in -a."
    }
  ],
  drills: [
    {
      title: "Change to the singular",
      note: "Keep the same case. Type the one word.",
      items: [
        { prompt: "domini (nominative plural)", answer: "dominus", reason: "Second declension nominative singular is -us." },
        { prompt: "poetae (nominative plural)", answer: "poeta", reason: "First declension masculine in -a: poeta, poetae." },
        { prompt: "aurigae (nominative plural)", answer: "auriga", reason: "Another first declension masculine in -a." },
        { prompt: "agri (nominative plural)", answer: "ager", reason: "Ager keeps no -e- before the ending: ager, agri." },
        { prompt: "puellarum (genitive plural)", answer: "puellae", reason: "First declension genitive singular is -ae." },
        { prompt: "equorum (genitive plural)", answer: "equi", reason: "Second declension genitive singular is -i." },
        { prompt: "bellorum (genitive plural)", answer: "belli", reason: "Neuter second declension genitive singular is -i." },
        { prompt: "regum (genitive plural)", answer: "regis", reason: "Third declension genitive singular is -is." },
        { prompt: "hominum (genitive plural)", answer: "hominis", reason: "The stem is homin-, so the genitive singular is hominis." },
        { prompt: "uxorum (genitive plural)", answer: "uxoris", reason: "The stem is uxor-, so the genitive singular is uxoris." },
        { prompt: "nominum (genitive plural)", answer: "nominis", reason: "The stem is nomin-, so the genitive singular is nominis." },
        { prompt: "bonarum (genitive plural, feminine)", answer: "bonae", reason: "The feminine genitive singular of bonus is bonae." }
      ]
    },
    {
      title: "Change to the plural",
      note: "Keep the same case. Type the one word.",
      items: [
        { prompt: "agri (genitive singular)", answer: "agrorum", reason: "Second declension genitive plural is -orum." },
        { prompt: "domini (genitive singular)", answer: "dominorum", reason: "Second declension genitive plural is -orum." },
        { prompt: "poetae (genitive singular)", answer: "poetarum", reason: "First declension genitive plural is -arum." },
        { prompt: "aurigae (genitive singular)", answer: "aurigarum", reason: "First declension genitive plural is -arum." },
        { prompt: "nigrae (genitive singular, feminine)", answer: "nigrarum", reason: "The feminine genitive plural of niger is nigrarum." },
        { prompt: "regis (genitive singular)", answer: "regum", reason: "Third declension genitive plural is -um, not -orum." },
        { prompt: "hominis (genitive singular)", answer: "hominum", reason: "Third declension genitive plural is -um." },
        { prompt: "equi (genitive singular)", answer: "equorum", reason: "Second declension genitive plural is -orum." },
        { prompt: "belli (genitive singular)", answer: "bellorum", reason: "Neuter second declension genitive plural is -orum." },
        { prompt: "puellae (dative singular)", answer: "puellis", reason: "First declension dative plural is -is, the same as the ablative." },
        { prompt: "equo (ablative singular)", answer: "equis", reason: "Second declension dative and ablative plural are both -is." },
        { prompt: "rege (ablative singular)", answer: "regibus", reason: "Third declension dative and ablative plural are both -ibus." }
      ]
    },
    {
      title: "Give the verb form",
      note: "Type the whole form, indicative active, as the course builds it: stem, then tense sign, then ending.",
      items: [
        { prompt: "pugnare, pluperfect, third person plural", answer: "pugnaverant", reason: "pugnav- plus -era- plus -nt." },
        { prompt: "monere, pluperfect, third person plural", answer: "monuerant", reason: "monu- plus -era- plus -nt. The perfect stem is monu-, not monev-." },
        { prompt: "regere, pluperfect, third person plural", answer: "rexerant", reason: "rex- plus -era- plus -nt." },
        { prompt: "pugnare, future, third person singular", answer: "pugnabit", reason: "pugna- plus -bi- plus -t." },
        { prompt: "monere, perfect, third person singular", answer: "monuit", reason: "monu- plus -it." },
        { prompt: "regere, present, first person singular", answer: "rego", reason: "reg- plus -o." },
        { prompt: "pugnare, imperfect, first person singular", answer: "pugnabam", reason: "pugna- plus -ba- plus -m." },
        { prompt: "monere, future, first person plural", answer: "monebimus", reason: "mone- plus -bi- plus -mus." },
        { prompt: "regere, future, third person plural", answer: "regent", reason: "Third conjugation future is -am, -es, -et, -emus, -etis, -ent." },
        { prompt: "pugnare, perfect, third person plural", answer: "pugnaverunt", reason: "pugnav- plus -erunt." },
        { prompt: "monere, imperfect, second person plural", answer: "monebatis", reason: "mone- plus -ba- plus -tis." },
        { prompt: "regere, perfect, first person singular", answer: "rexi", reason: "rex- plus -i." },
        { prompt: "pugnare, future perfect, third person singular", answer: "pugnaverit", reason: "pugnav- plus -er- plus -it." },
        { prompt: "regere, imperfect, third person plural", answer: "regebant", reason: "reg- plus -eba- plus -nt." }
      ]
    }
  ]
};
