import type { LatinMcq, LatinTf } from "./types";

// Latin questions for the exam's two formats only: multiple choice and true
// or false. Every item was checked against generated declension and
// conjugation tables, not written from memory: see the reason on each one.

export const latinMcq: LatinMcq[] = [
  {
    prompt: "Puellarum is a noun from the first declension in …………. case, plural.",
    options: ["nominative", "dative", "accusative", "genitive"],
    answer: 3,
    reason: "Puellarum is the genitive plural of puella, a first declension feminine noun.",
  },
  {
    prompt: "Nautae is a noun from the first declension in …………. case, plural.",
    options: ["dative", "accusative", "nominative", "genitive"],
    answer: 2,
    reason: "Nautae is the nominative plural of nauta, a first declension masculine noun.",
  },
  {
    prompt: "Agricolam is a noun from the first declension in …………. case, singular.",
    options: ["dative", "accusative", "nominative", "genitive"],
    answer: 1,
    reason: "Agricolam is the accusative singular of agricola, a first declension masculine noun.",
  },
  {
    prompt: "Domino is a noun from the second declension in …………. case, singular.",
    options: ["genitive", "accusative", "dative", "nominative"],
    answer: 2,
    reason: "Domino is the dative singular of dominus, a second declension masculine noun.",
  },
  {
    prompt: "Servi is a noun from the second declension in …………. case, singular.",
    options: ["nominative", "dative", "accusative", "genitive"],
    answer: 3,
    reason: "Servi is the genitive singular of servus, a second declension masculine noun.",
  },
  {
    prompt: "Agri is a noun from the second declension in …………. case, singular.",
    options: ["accusative", "genitive", "nominative", "dative"],
    answer: 1,
    reason: "Agri is the genitive singular of ager, a second declension masculine noun.",
  },
  {
    prompt: "Pueros is a noun from the second declension in …………. case, plural.",
    options: ["accusative", "nominative", "genitive", "dative"],
    answer: 0,
    reason: "Pueros is the accusative plural of puer, a second declension masculine noun.",
  },
  {
    prompt: "Regno is a noun from the second declension in …………. case, singular.",
    options: ["nominative", "genitive", "accusative", "dative"],
    answer: 3,
    reason: "Regno is the dative singular of regnum, a second declension neuter noun.",
  },
  {
    prompt: "Regum is a noun from the third declension in …………. case, plural.",
    options: ["dative", "accusative", "genitive", "nominative"],
    answer: 2,
    reason: "Regum is the genitive plural of rex, a third declension masculine noun.",
  },
  {
    prompt: "Homine is a noun from the third declension in …………. case, singular.",
    options: ["dative", "ablative", "nominative", "genitive"],
    answer: 1,
    reason: "Homine is the ablative singular of homo, a third declension masculine noun.",
  },
  {
    prompt: "Militibus is a noun from the third declension in …………. case, plural.",
    options: ["dative", "nominative", "genitive", "accusative"],
    answer: 0,
    reason: "Militibus is the dative plural of miles, a third declension masculine noun.",
  },
  {
    prompt: "Matri is a noun from the third declension in …………. case, singular.",
    options: ["nominative", "genitive", "accusative", "dative"],
    answer: 3,
    reason: "Matri is the dative singular of mater, a third declension feminine noun.",
  },
  {
    prompt: "Leges is a noun from the third declension in …………. case, plural.",
    options: ["ablative", "nominative", "genitive", "dative"],
    answer: 1,
    reason: "Leges is the nominative plural of lex, a third declension feminine noun.",
  },
  {
    prompt: "Nominum is a noun from the third declension in …………. case, plural.",
    options: ["dative", "accusative", "genitive", "nominative"],
    answer: 2,
    reason: "Nominum is the genitive plural of nomen, a third declension neuter noun.",
  },
  {
    prompt: "Corpora is a noun from the third declension in …………. case, plural.",
    options: ["genitive", "dative", "ablative", "nominative"],
    answer: 3,
    reason: "Corpora is the nominative plural of corpus, a third declension neuter noun.",
  },
  {
    prompt: "Ducem is a noun from the third declension in …………. case, singular.",
    options: ["accusative", "nominative", "genitive", "dative"],
    answer: 0,
    reason: "Ducem is the accusative singular of dux, a third declension masculine noun.",
  },
  {
    prompt: "Temporis is a noun from the third declension in …………. case, singular.",
    options: ["accusative", "genitive", "nominative", "dative"],
    answer: 1,
    reason: "Temporis is the genitive singular of tempus, a third declension neuter noun.",
  },
  {
    prompt: "The tense of the verb laudaverant is ………….. indicative active.",
    options: ["present", "imperfect", "future", "pluperfect"],
    answer: 3,
    reason: "laudaverant is the pluperfect indicative active, 3rd person plural.",
  },
  {
    prompt: "The tense of the verb amabit is ………….. indicative active.",
    options: ["imperfect", "perfect", "future", "present"],
    answer: 2,
    reason: "amabit is the future indicative active, 3rd person singular.",
  },
  {
    prompt: "The tense of the verb pugnaverunt is ………….. indicative active.",
    options: ["future", "perfect", "present", "imperfect"],
    answer: 1,
    reason: "pugnaverunt is the perfect indicative active, 3rd person plural.",
  },
  {
    prompt: "The tense of the verb monueram is ………….. indicative active.",
    options: ["pluperfect", "present", "imperfect", "future"],
    answer: 0,
    reason: "monueram is the pluperfect indicative active, 1st person singular.",
  },
  {
    prompt: "The tense of the verb monebant is ………….. indicative active.",
    options: ["present", "future", "perfect", "imperfect"],
    answer: 3,
    reason: "monebant is the imperfect indicative active, 3rd person plural.",
  },
  {
    prompt: "The tense of the verb habuerunt is ………….. indicative active.",
    options: ["imperfect", "future", "perfect", "present"],
    answer: 2,
    reason: "habuerunt is the perfect indicative active, 3rd person plural.",
  },
  {
    prompt: "The tense of the verb rexerunt is ………….. indicative active.",
    options: ["future", "perfect", "present", "imperfect"],
    answer: 1,
    reason: "rexerunt is the perfect indicative active, 3rd person plural.",
  },
  {
    prompt: "The tense of the verb regebat is ………….. indicative active.",
    options: ["imperfect", "present", "future", "perfect"],
    answer: 0,
    reason: "regebat is the imperfect indicative active, 3rd person singular.",
  },
  {
    prompt: "The tense of the verb reget is ………….. indicative active.",
    options: ["present", "imperfect", "perfect", "future"],
    answer: 3,
    reason: "reget is the future indicative active, 3rd person singular.",
  },
  {
    prompt: "The tense of the verb duxerat is ………….. indicative active.",
    options: ["imperfect", "future", "pluperfect", "present"],
    answer: 2,
    reason: "duxerat is the pluperfect indicative active, 3rd person singular.",
  },
  {
    prompt: "The tense of the verb miserunt is ………….. indicative active.",
    options: ["future", "perfect", "present", "imperfect"],
    answer: 1,
    reason: "miserunt is the perfect indicative active, 3rd person plural.",
  },
  {
    prompt: "The tense of the verb legerat is ………….. indicative active.",
    options: ["pluperfect", "present", "imperfect", "future"],
    answer: 0,
    reason: "legerat is the pluperfect indicative active, 3rd person singular.",
  },
  {
    prompt: "The tense of the verb scribent is ………….. indicative active.",
    options: ["present", "imperfect", "perfect", "future"],
    answer: 3,
    reason: "scribent is the future indicative active, 3rd person plural.",
  },
  {
    prompt: "The tense of the verb vincit is ………….. indicative active.",
    options: ["future", "perfect", "present", "imperfect"],
    answer: 2,
    reason: "vincit is the present indicative active, 3rd person singular.",
  },
  {
    prompt: "The tense of the verb ceperunt is ………….. indicative active.",
    options: ["future", "perfect", "present", "imperfect"],
    answer: 1,
    reason: "ceperunt is the perfect indicative active, 3rd person plural.",
  },
  {
    prompt: "The tense of the verb fecerant is ………….. indicative active.",
    options: ["pluperfect", "present", "imperfect", "future"],
    answer: 0,
    reason: "fecerant is the pluperfect indicative active, 3rd person plural.",
  },
  {
    prompt: "The perfect stem of the verb regere is ………….",
    options: ["dic-", "duc-", "fac-", "rex-"],
    answer: 3,
    reason: "The perfect stem of regere is rex-, so the perfect is rexi.",
  },
  {
    prompt: "The perfect stem of the verb scribere is ………….",
    options: ["duc-", "fac-", "scrips-", "dic-"],
    answer: 2,
    reason: "The perfect stem of scribere is scrips-, so the perfect is scripsi.",
  },
  {
    prompt: "The perfect stem of the verb dicere is ………….",
    options: ["dix-", "dic-", "duc-", "fac-"],
    answer: 0,
    reason: "The perfect stem of dicere is dix-, so the perfect is dixi.",
  },
  {
    prompt: "The perfect stem of the verb facere is ………….",
    options: ["fac-", "fec-", "dic-", "duc-"],
    answer: 1,
    reason: "The perfect stem of facere is fec-, so the perfect is feci.",
  },
  {
    prompt: "The perfect stem of the verb mittere is ………….",
    options: ["dic-", "duc-", "fac-", "mis-"],
    answer: 3,
    reason: "The perfect stem of mittere is mis-, so the perfect is misi.",
  },
  {
    prompt: "The perfect stem of the verb ducere is ………….",
    options: ["duc-", "fac-", "dux-", "dic-"],
    answer: 2,
    reason: "The perfect stem of ducere is dux-, so the perfect is duxi.",
  },
  {
    prompt: "Bonis is an adjective of the first class in …………. case, plural.",
    options: ["nominative", "genitive", "accusative", "dative"],
    answer: 3,
    reason: "Bonis is the dative plural of bonus.",
  },
  {
    prompt: "Magnae is an adjective of the first class in …………. case, singular.",
    options: ["accusative", "ablative", "genitive", "nominative"],
    answer: 2,
    reason: "Magnae is the genitive singular of magnus.",
  },
  {
    prompt: "Nigrorum is an adjective of the first class in …………. case, plural.",
    options: ["accusative", "genitive", "nominative", "dative"],
    answer: 1,
    reason: "Nigrorum is the genitive plural of niger.",
  },
  {
    prompt: "Pulchram is an adjective of the first class in …………. case, singular.",
    options: ["accusative", "nominative", "genitive", "dative"],
    answer: 0,
    reason: "Pulchram is the accusative singular of pulcher.",
  },
  {
    prompt: "Miseras is an adjective of the first class in …………. case, plural.",
    options: ["genitive", "dative", "accusative", "nominative"],
    answer: 2,
    reason: "Miseras is the accusative plural of miser.",
  },
  {
    prompt: "Clarum is an adjective of the first class in …………. case, singular.",
    options: ["genitive", "dative", "ablative", "nominative"],
    answer: 3,
    reason: "Clarum is the nominative singular of clarus.",
  },
  {
    prompt: "In the phrase «nauta …………», which form of bonus agrees with the noun?",
    options: ["bonus", "bona", "bonum", "bonae"],
    answer: 0,
    reason: "Nauta is a masculine noun of the first declension, so the adjective is masculine: nauta bonus.",
  },
  {
    prompt: "In the phrase «templa …………», which form of magnus agrees with the noun?",
    options: ["magnus", "magnae", "magna", "magni"],
    answer: 2,
    reason: "Templa is a neuter plural, so the adjective is neuter nominative or accusative plural: templa magna.",
  },
];

export const latinTf: LatinTf[] = [
  {
    prompt: "Puellae is a noun from the first declension in the genitive case, singular.",
    answer: true,
    reason: "Puellae is the genitive singular of puella, a first declension feminine noun.",
  },
  {
    prompt: "Puellae is a noun from the first declension in the nominative case, singular.",
    answer: false,
    reason: "Puellae is the genitive singular, dative singular, nominative plural or vocative plural of puella. The nominative singular is puella.",
  },
  {
    prompt: "Nautae is a noun from the first declension in the nominative case, plural.",
    answer: true,
    reason: "Nautae is the nominative plural of nauta, a first declension masculine noun.",
  },
  {
    prompt: "Agricolarum is a noun from the first declension in the accusative case, plural.",
    answer: false,
    reason: "Agricolarum is the genitive plural of agricola. The accusative plural is agricolas.",
  },
  {
    prompt: "Mensam is a noun from the first declension in the ablative case, singular.",
    answer: false,
    reason: "Mensam is the accusative singular of mensa. The ablative singular is mensa.",
  },
  {
    prompt: "Viarum is a noun from the first declension in the genitive case, plural.",
    answer: true,
    reason: "Viarum is the genitive plural of via, a first declension feminine noun.",
  },
  {
    prompt: "Domini is a noun from the second declension in the nominative case, singular.",
    answer: false,
    reason: "Domini is the genitive singular, nominative plural or vocative plural of dominus. The nominative singular is dominus.",
  },
  {
    prompt: "Servos is a noun from the second declension in the accusative case, plural.",
    answer: true,
    reason: "Servos is the accusative plural of servus, a second declension masculine noun.",
  },
  {
    prompt: "Agro is a noun from the second declension in the nominative case, singular.",
    answer: false,
    reason: "Agro is the dative singular or ablative singular of ager. The nominative singular is ager.",
  },
  {
    prompt: "Pueri is a noun from the second declension in the genitive case, singular.",
    answer: true,
    reason: "Pueri is the genitive singular of puer, a second declension masculine noun.",
  },
  {
    prompt: "Librorum is a noun from the second declension in the genitive case, plural.",
    answer: true,
    reason: "Librorum is the genitive plural of liber, a second declension masculine noun.",
  },
  {
    prompt: "Regna is a noun from the second declension in the nominative case, plural.",
    answer: true,
    reason: "Regna is the nominative plural of regnum, a second declension neuter noun.",
  },
  {
    prompt: "Belli is a noun from the second declension in the genitive case, singular.",
    answer: true,
    reason: "Belli is the genitive singular of bellum, a second declension neuter noun.",
  },
  {
    prompt: "Regem is a noun from the third declension in the accusative case, singular.",
    answer: true,
    reason: "Regem is the accusative singular of rex, a third declension masculine noun.",
  },
  {
    prompt: "Regibus is a noun from the third declension in the dative case, plural.",
    answer: true,
    reason: "Regibus is the dative plural of rex, a third declension masculine noun.",
  },
  {
    prompt: "Hominum is a noun from the third declension in the genitive case, plural.",
    answer: true,
    reason: "Hominum is the genitive plural of homo, a third declension masculine noun.",
  },
  {
    prompt: "Militis is a noun from the third declension in the nominative case, singular.",
    answer: false,
    reason: "Militis is the genitive singular of miles. The nominative singular is miles.",
  },
  {
    prompt: "Matris is a noun from the third declension in the genitive case, singular.",
    answer: true,
    reason: "Matris is the genitive singular of mater, a third declension feminine noun.",
  },
  {
    prompt: "Uxores is a noun from the third declension in the nominative case, plural.",
    answer: true,
    reason: "Uxores is the nominative plural of uxor, a third declension feminine noun.",
  },
  {
    prompt: "Legem is a noun from the third declension in the ablative case, singular.",
    answer: false,
    reason: "Legem is the accusative singular of lex. The ablative singular is lege.",
  },
  {
    prompt: "Ducis is a noun from the third declension in the dative case, singular.",
    answer: false,
    reason: "Ducis is the genitive singular of dux. The dative singular is duci.",
  },
  {
    prompt: "Nomina is a noun from the third declension in the accusative case, plural.",
    answer: true,
    reason: "Nomina is the accusative plural of nomen, a third declension neuter noun.",
  },
  {
    prompt: "Corporis is a noun from the third declension in the genitive case, singular.",
    answer: true,
    reason: "Corporis is the genitive singular of corpus, a third declension neuter noun.",
  },
  {
    prompt: "Tempora is a noun from the third declension in the nominative case, singular.",
    answer: false,
    reason: "Tempora is the nominative plural, accusative plural or vocative plural of tempus. The nominative singular is tempus.",
  },
  {
    prompt: "Vocem is a noun from the third declension in the accusative case, singular.",
    answer: true,
    reason: "Vocem is the accusative singular of vox, a third declension feminine noun.",
  },
  {
    prompt: "The tense of the verb laudaverat is the pluperfect indicative active.",
    answer: true,
    reason: "laudaverat is the pluperfect indicative active, 3rd person singular.",
  },
  {
    prompt: "The tense of the verb laudavit is the perfect indicative active.",
    answer: true,
    reason: "laudavit is the perfect indicative active, 3rd person singular.",
  },
  {
    prompt: "The tense of the verb amabunt is the future indicative active.",
    answer: true,
    reason: "amabunt is the future indicative active, 3rd person plural.",
  },
  {
    prompt: "The tense of the verb pugnaverunt is the present indicative active.",
    answer: false,
    reason: "pugnaverunt is the perfect 3rd person plural, not the present.",
  },
  {
    prompt: "The tense of the verb portabant is the imperfect indicative active.",
    answer: true,
    reason: "portabant is the imperfect indicative active, 3rd person plural.",
  },
  {
    prompt: "The tense of the verb occupaverant is the pluperfect indicative active.",
    answer: true,
    reason: "occupaverant is the pluperfect indicative active, 3rd person plural.",
  },
  {
    prompt: "The tense of the verb vocabit is the perfect indicative active.",
    answer: false,
    reason: "vocabit is the future 3rd person singular, not the perfect.",
  },
  {
    prompt: "The tense of the verb spectavimus is the perfect indicative active.",
    answer: true,
    reason: "spectavimus is the perfect indicative active, 1st person plural.",
  },
  {
    prompt: "The tense of the verb monuit is the perfect indicative active.",
    answer: true,
    reason: "monuit is the perfect indicative active, 3rd person singular.",
  },
  {
    prompt: "The tense of the verb monebimus is the future indicative active.",
    answer: true,
    reason: "monebimus is the future indicative active, 1st person plural.",
  },
  {
    prompt: "The tense of the verb habebat is the imperfect indicative active.",
    answer: true,
    reason: "habebat is the imperfect indicative active, 3rd person singular.",
  },
  {
    prompt: "The tense of the verb tenuerunt is the pluperfect indicative active.",
    answer: false,
    reason: "tenuerunt is the perfect 3rd person plural, not the pluperfect.",
  },
  {
    prompt: "The tense of the verb viderat is the pluperfect indicative active.",
    answer: true,
    reason: "viderat is the pluperfect indicative active, 3rd person singular.",
  },
  {
    prompt: "The tense of the verb docet is the present indicative active.",
    answer: true,
    reason: "docet is the present indicative active, 3rd person singular.",
  },
  {
    prompt: "The tense of the verb rexit is the perfect indicative active.",
    answer: true,
    reason: "rexit is the perfect indicative active, 3rd person singular.",
  },
  {
    prompt: "The tense of the verb rexerant is the pluperfect indicative active.",
    answer: true,
    reason: "rexerant is the pluperfect indicative active, 3rd person plural.",
  },
  {
    prompt: "The tense of the verb ducent is the present indicative active.",
    answer: false,
    reason: "ducent is the future 3rd person plural, not the present.",
  },
  {
    prompt: "The tense of the verb miserat is the pluperfect indicative active.",
    answer: true,
    reason: "miserat is the pluperfect indicative active, 3rd person singular.",
  },
  {
    prompt: "The tense of the verb legunt is the present indicative active.",
    answer: true,
    reason: "legunt is the present indicative active, 3rd person plural.",
  },
  {
    prompt: "The tense of the verb scripserint is the perfect indicative active.",
    answer: false,
    reason: "scripserint is the future perfect 3rd person plural, not the perfect.",
  },
  {
    prompt: "The tense of the verb vicerat is the pluperfect indicative active.",
    answer: true,
    reason: "vicerat is the pluperfect indicative active, 3rd person singular.",
  },
  {
    prompt: "The tense of the verb crediderunt is the perfect indicative active.",
    answer: true,
    reason: "crediderunt is the perfect indicative active, 3rd person plural.",
  },
  {
    prompt: "The tense of the verb dixerit is the future perfect indicative active.",
    answer: true,
    reason: "dixerit is the future perfect indicative active, 3rd person singular.",
  },
  {
    prompt: "The tense of the verb cepit is the perfect indicative active.",
    answer: true,
    reason: "cepit is the perfect indicative active, 3rd person singular.",
  },
  {
    prompt: "The tense of the verb fecerant is the pluperfect indicative active.",
    answer: true,
    reason: "fecerant is the pluperfect indicative active, 3rd person plural.",
  },
  {
    prompt: "The tense of the verb regebant is the imperfect indicative active.",
    answer: true,
    reason: "regebant is the imperfect indicative active, 3rd person plural.",
  },
  {
    prompt: "The tense of the verb monuerit is the perfect indicative active.",
    answer: false,
    reason: "monuerit is the future perfect 3rd person singular, not the perfect.",
  },
  {
    prompt: "The tense of the verb laudaverit is the future perfect indicative active.",
    answer: true,
    reason: "laudaverit is the future perfect indicative active, 3rd person singular.",
  },
  {
    prompt: "The verb monere belongs to the third conjugation.",
    answer: false,
    reason: "monere belongs to the second conjugation, not the third.",
  },
  {
    prompt: "The verb regere belongs to the third conjugation.",
    answer: true,
    reason: "regere ends in -ere and belongs to the third conjugation.",
  },
  {
    prompt: "The verb ducere belongs to the second conjugation.",
    answer: false,
    reason: "ducere belongs to the third conjugation, not the second.",
  },
  {
    prompt: "The verb laudare belongs to the first conjugation.",
    answer: true,
    reason: "laudare ends in -are and belongs to the first conjugation.",
  },
  {
    prompt: "The verb mittere belongs to the first conjugation.",
    answer: false,
    reason: "mittere belongs to the third conjugation, not the first.",
  },
  {
    prompt: "The verb habere belongs to the second conjugation.",
    answer: true,
    reason: "habere ends in -ere and belongs to the second conjugation.",
  },
  {
    prompt: "The verb facere belongs to the second conjugation.",
    answer: false,
    reason: "facere belongs to the third conjugation, not the second.",
  },
  {
    prompt: "The verb pugnare belongs to the first conjugation.",
    answer: true,
    reason: "pugnare ends in -are and belongs to the first conjugation.",
  },
  {
    prompt: "Bonae is an adjective of the first class in the genitive case, singular.",
    answer: true,
    reason: "Bonae is the genitive singular of the adjective bonus.",
  },
  {
    prompt: "Bonam is an adjective of the first class in the accusative case, singular.",
    answer: true,
    reason: "Bonam is the accusative singular of the adjective bonus.",
  },
  {
    prompt: "Malorum is an adjective of the first class in the genitive case, plural.",
    answer: true,
    reason: "Malorum is the genitive plural of the adjective malus.",
  },
  {
    prompt: "Magnis is an adjective of the first class in the ablative case, plural.",
    answer: true,
    reason: "Magnis is the ablative plural of the adjective magnus.",
  },
  {
    prompt: "Nigra is an adjective of the first class in the nominative case, singular.",
    answer: true,
    reason: "Nigra is the nominative singular of the adjective niger.",
  },
  {
    prompt: "Pulchrum is an adjective of the first class in the accusative case, singular.",
    answer: true,
    reason: "Pulchrum is the accusative singular of the adjective pulcher.",
  },
  {
    prompt: "Liberae is an adjective of the first class in the nominative case, plural.",
    answer: true,
    reason: "Liberae is the nominative plural of the adjective liber.",
  },
  {
    prompt: "Miserorum is an adjective of the first class in the genitive case, plural.",
    answer: true,
    reason: "Miserorum is the genitive plural of the adjective miser.",
  },
  {
    prompt: "Claras is an adjective of the first class in the accusative case, plural.",
    answer: true,
    reason: "Claras is the accusative plural of the adjective clarus.",
  },
  {
    prompt: "Longo is an adjective of the first class in the nominative case, singular.",
    answer: false,
    reason: "Longo is the dative singular (masculine), ablative singular (masculine), dative singular (neuter), ablative singular (neuter) of longus, not the nominative singular.",
  },
  {
    prompt: "In the phrase «domina bona», the adjective agrees with its noun in case, number and gender.",
    answer: true,
    reason: "Domina is feminine nominative singular, and bona is feminine nominative singular, so the two agree.",
  },
  {
    prompt: "In the phrase «servi boni», the adjective agrees with its noun in case, number and gender.",
    answer: true,
    reason: "Servi is masculine nominative plural and boni is masculine nominative plural, so they agree.",
  },
  {
    prompt: "In the phrase «regem bonam», the adjective agrees with its noun.",
    answer: false,
    reason: "Regem is masculine accusative singular, so the adjective has to be bonum, not the feminine bonam.",
  },
  {
    prompt: "An adjective of the first class always takes the same ending as its noun.",
    answer: false,
    reason: "It agrees in case, number and gender, but the endings come from its own declension: puella bona, but nauta bonus.",
  },
];

export const latinQuestionsSubject = "لغة لاتينية";
