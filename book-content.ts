export type Example = {
  ar: string;
  translit: string;
  en: string;
};

export type Section = {
  heading: string;
  body: string;
  bullets?: string[];
  examples?: Example[];
  table?: {
    caption?: string;
    headers: string[];
    rows: string[][];
  };
};

export type Chapter = {
  id: string;
  number: number;
  titleEn: string;
  titleAr: string;
  subtitle: string;
  sections: Section[];
};

export const chapters: Chapter[] = [
  {
    id: "sounds",
    number: 1,
    titleEn: "Sounds & Letters",
    titleAr: "الحُرُوفُ وَالأَصْوَات",
    subtitle:
      "How the Arabic script works, the vowel marks that carry the sound, and how to read your first words.",
    sections: [
      {
        heading: "Written right to left",
        body: "Arabic is written from right to left and is always cursive — most letters join to the letter that follows them. There are 28 letters. Each letter has a base shape, and dots above or below it are what tell similar shapes apart. Short vowels are usually written as small marks above or below the letters.",
        examples: [
          { ar: "ب ت ث", translit: "b — t — th", en: "One base shape, different dots" },
          { ar: "ن ن ن", translit: "nūn in three positions", en: "Letters change shape when they join" },
        ],
      },
      {
        heading: "Short vowels (al-ḥarakāt)",
        body: "The short vowels are small marks placed on or under a consonant. They are the most important thing to learn first, because they decide how a word sounds.",
        table: {
          caption: "The core vowel marks",
          headers: ["Mark", "Name", "Sound", "Example"],
          rows: [
            ["بَ", "fatḥa", "a", "ba"],
            ["بِ", "kasra", "i", "bi"],
            ["بُ", "ḍamma", "u", "bu"],
            ["بْ", "sukūn", "no vowel", "b"],
            ["بّ", "shadda", "double consonant", "bb"],
          ],
        },
      },
      {
        heading: "Long vowels (ḥurūf al-madd)",
        body: "Three letters can stretch a short vowel into a long one: alif (ا) after a fatḥa, wāw (و) after a ḍamma, and yāʾ (ي) after a kasra.",
        examples: [
          { ar: "كِتَاب", translit: "kitāb", en: "book — long ā" },
          { ar: "نُور", translit: "nūr", en: "light — long ū" },
          { ar: "فِيل", translit: "fīl", en: "elephant — long ī" },
        ],
      },
      {
        heading: "Sun and moon letters",
        body: "The definite article is al- (ال). With “moon letters” the l is pronounced clearly. With “sun letters” the l merges into the following letter, which doubles. The written form stays the same — only the pronunciation changes.",
        examples: [
          { ar: "الْقَمَر", translit: "al-qamar", en: "the moon — qāf is a moon letter" },
          { ar: "الشَّمْس", translit: "ash-shams", en: "the sun — shīn is a sun letter" },
        ],
      },
      {
        heading: "The 28 letters",
        body: "Learn the letters in this order. The sound column gives the usual English approximation; the dots on the page are what you should really watch.",
        table: {
          caption: "The Arabic alphabet",
          headers: ["Letter", "Name", "Sound"],
          rows: [
            ["ا", "alif", "ā"], ["ب", "bāʾ", "b"], ["ت", "tāʾ", "t"],
            ["ث", "thāʾ", "th"], ["ج", "jīm", "j"], ["ح", "ḥāʾ", "ḥ"],
            ["خ", "khāʾ", "kh"], ["د", "dāl", "d"], ["ذ", "dhāl", "dh"],
            ["ر", "rāʾ", "r"], ["ز", "zāy", "z"], ["س", "sīn", "s"],
            ["ش", "shīn", "sh"], ["ص", "ṣād", "ṣ"], ["ض", "ḍād", "ḍ"],
            ["ط", "ṭāʾ", "ṭ"], ["ظ", "ẓāʾ", "ẓ"], ["ع", "ʿayn", "ʿ"],
            ["غ", "ghayn", "gh"], ["ف", "fāʾ", "f"], ["ق", "qāf", "q"],
            ["ك", "kāf", "k"], ["ل", "lām", "l"], ["م", "mīm", "m"],
            ["ن", "nūn", "n"], ["ه", "hāʾ", "h"], ["و", "wāw", "w"],
            ["ي", "yāʾ", "y"],
          ],
        },
      },
    ],
  },
  {
    id: "nouns",
    number: 2,
    titleEn: "Nouns & Their Forms",
    titleAr: "الأَسْمَاء",
    subtitle:
      "Gender, number, definiteness and the three cases that shape every Arabic noun.",
    sections: [
      {
        heading: "Every noun has a gender",
        body: "Arabic nouns are either masculine or feminine. There is no neutral. Masculine is the default; feminine nouns often end in tāʾ marbūṭa (ة), though some feminine words do not, and some masculine words do. Gender matters because adjectives, pronouns and verbs must agree with it.",
        examples: [
          { ar: "كِتَاب", translit: "kitāb", en: "book — masculine" },
          { ar: "مَدْرَسَة", translit: "madrasa", en: "school — feminine" },
        ],
      },
      {
        heading: "Singular, dual and plural",
        body: "Arabic has a special form for exactly two things — the dual — which English does not have. Plurals are either “sound” (formed by adding an ending) or “broken” (formed by changing the vowels inside the word).",
        examples: [
          { ar: "بَيْت", translit: "bayt", en: "one house" },
          { ar: "بَيْتَان", translit: "baytān", en: "two houses (dual)" },
          { ar: "بُيُوت", translit: "buyūt", en: "houses (broken plural)" },
          { ar: "مُعَلِّمُون", translit: "muʿallimūn", en: "teachers (sound plural)" },
        ],
      },
      {
        heading: "Definite and indefinite",
        body: "An indefinite noun carries tanwīn — a doubled vowel mark at the end, heard as -n. To make a noun definite, add the article al- (ال) and drop the tanwīn. Arabic has no word for “a” or “an”; indefiniteness is simply the absence of al-.",
        examples: [
          { ar: "كِتَابٌ", translit: "kitābun", en: "a book" },
          { ar: "الْكِتَابُ", translit: "al-kitābu", en: "the book" },
        ],
      },
      {
        heading: "The three cases",
        body: "A noun's ending changes according to its job in the sentence. This is called iʿrāb. The three core cases are nominative (subject), accusative (object) and genitive (after a preposition or in a possessive construction).",
        table: {
          caption: "Case endings for a singular noun",
          headers: ["Case", "Job", "Ending", "Example"],
          rows: [
            ["Nominative (rafʿ)", "subject", "-u", "الْكِتَابُ"],
            ["Accusative (naṣb)", "direct object", "-a", "الْكِتَابَ"],
            ["Genitive (jarr)", "after a preposition", "-i", "الْكِتَابِ"],
          ],
        },
      },
      {
        heading: "Possession with iḍāfa",
        body: "To say “X of Y” or “Y's X”, put the two nouns side by side. The first noun takes no article and no tanwīn, and the second noun goes into the genitive. The relationship is read from the second noun backwards.",
        examples: [
          { ar: "كِتَابُ الطَّالِبِ", translit: "kitābu ṭ-ṭālibi", en: "the student's book" },
          { ar: "بَابُ الْبَيْتِ", translit: "bābu l-bayti", en: "the door of the house" },
        ],
      },
    ],
  },
  {
    id: "verbs",
    number: 3,
    titleEn: "Verbs & Sentences",
    titleAr: "الأَفْعَالُ وَالجُمَل",
    subtitle:
      "The root system, the tenses, and the two sentence patterns that hold Arabic together.",
    sections: [
      {
        heading: "Words grow from roots",
        body: "Most Arabic words are built from a three-letter root that carries a core meaning. By adding vowels and patterns around the root, you get related words: a verb, a noun, a place, a doer. The root ك-ت-ب (k-t-b) is about writing.",
        examples: [
          { ar: "كَتَبَ", translit: "kataba", en: "he wrote" },
          { ar: "كِتَاب", translit: "kitāb", en: "book" },
          { ar: "مَكْتَب", translit: "maktab", en: "office / desk" },
          { ar: "كَاتِب", translit: "kātib", en: "writer" },
        ],
      },
      {
        heading: "The tenses",
        body: "Arabic has two main tenses — past and present — plus an imperative. The past tense is built by changing the endings; the present tense adds a prefix (and often an ending) to show who is doing the action.",
        table: {
          caption: "The root ك-ت-ب in the past tense",
          headers: ["Person", "Arabic", "Meaning"],
          rows: [
            ["he", "كَتَبَ", "he wrote"],
            ["she", "كَتَبَتْ", "she wrote"],
            ["I", "كَتَبْتُ", "I wrote"],
            ["you (m.)", "كَتَبْتَ", "you wrote"],
            ["we", "كَتَبْنَا", "we wrote"],
            ["they (m.)", "كَتَبُوا", "they wrote"],
          ],
        },
      },
      {
        heading: "The present tense",
        body: "The present tense begins with one of four prefixes: أ- (I), ن- (we), ت- (you / she), ي- (he / they). The prefix is the fastest clue to who is acting.",
        examples: [
          { ar: "أَكْتُبُ", translit: "aktubu", en: "I write" },
          { ar: "نَكْتُبُ", translit: "naktubu", en: "we write" },
          { ar: "تَكْتُبُ", translit: "taktubu", en: "you write / she writes" },
          { ar: "يَكْتُبُ", translit: "yaktubu", en: "he writes" },
        ],
      },
      {
        heading: "Nominal sentences",
        body: "A sentence that begins with a noun is a nominal sentence (jumlah ismiyya): subject + predicate. Arabic has no present-tense word for “is” or “are” — it is simply understood.",
        examples: [
          { ar: "الطَّالِبُ مُجْتَهِدٌ", translit: "aṭ-ṭālibu mujtahidun", en: "The student is hardworking" },
          { ar: "الْبَيْتُ كَبِيرٌ", translit: "al-baytu kabīrun", en: "The house is big" },
        ],
      },
      {
        heading: "Verbal sentences",
        body: "A sentence that begins with a verb is a verbal sentence (jumlah fiʿliyya): verb + subject + object. The verb comes first, the doer follows, and the object comes last.",
        examples: [
          { ar: "قَرَأَ الطَّالِبُ الْكِتَابَ", translit: "qaraʾa ṭ-ṭālibu l-kitāba", en: "The student read the book" },
          { ar: "شَرِبَتِ الْبِنْتُ الْمَاءَ", translit: "sharibati l-bintu l-māʾa", en: "The girl drank the water" },
        ],
      },
      {
        heading: "Putting it together",
        body: "You now have the three foundations of Arabic: the sounds and vowel marks, the noun with its gender, number, definiteness and case, and the verb with its root and tense. Read a short sentence and ask three questions — where is the noun, what case is it in, and which verb pattern is it using.",
        bullets: [
          "Vowel marks decide pronunciation — read them first.",
          "Nouns change ending by job: -u subject, -a object, -i after a preposition.",
          "The present tense prefix tells you who is acting.",
          "Arabic has no word for “is” in the present — subject and predicate simply sit together.",
        ],
      },
    ],
  },
];
