// 測驗資料：四種類型與 40 題。
// 中文欄位名稱加上 En 就是英文版。
// 每題的 types 是它所屬的類型，一題可以同時屬於多種類型；每種類型各有 14 題。
const quizData = {
  types: [
    {
      key: "neuroticism",
      name: "神經質父母",
      nameEn: "Driven parent",
      shortName: "神經質",
      shortNameEn: "Driven",
      description:
        "強迫性目標導向、非常忙碌、無法克制想要把事情做到完美，同時嚴以待人。雖然很少花時間同理孩子，但全盤掌控並介入孩子的生活規劃。",
      descriptionEn:
        "Compulsively goal-oriented and very busy, unable to stop trying to make everything perfect, and strict with others. They rarely take time to empathize with their children, yet they control and interfere in their children's life plans.",
    },
    {
      key: "negative",
      name: "消極型父母",
      nameEn: "Passive parent",
      shortName: "消極型",
      shortNameEn: "Passive",
      description:
        "有著放任的心態，排斥處理引發不愉快的事情。他們看似較其他類型父母不具傷害性，但也會造成負面影響。他們總扮白臉，躲在強勢的另一半背後，會為了息事寧人睜一隻眼閉一隻眼，默許或忽視虐待發生。",
      descriptionEn:
        "They take a hands-off attitude and avoid dealing with anything upsetting. They may seem less harmful than the other types, but they have negative effects too. They always play the good guy, hiding behind a more dominant partner, and turn a blind eye to keep the peace, tacitly allowing or ignoring abuse.",
    },
    {
      key: "emotional",
      name: "情緒化父母",
      nameEn: "Emotional parent",
      shortName: "情緒化",
      shortNameEn: "Emotional",
      description:
        "受情緒和感覺驅使，在過分涉入和突然抽身間搖擺不定，不穩定和無法預料的狀況令人害怕。他們在焦慮時會手足無措，得靠他人幫忙穩定情緒。遇到一點不開心就像是世界末日，對他們來說，別人不是救命恩人，就是背棄者。",
      descriptionEn:
        "Driven by emotions and feelings, they swing between being overinvolved and suddenly pulling away. Their instability and unpredictability are frightening. When anxious, they become overwhelmed and rely on others to steady them. Any small upset can feel like the end of the world, and they see others as either rescuers or deserters.",
    },
    {
      key: "indifferent",
      name: "冷漠型父母",
      nameEn: "Rejecting parent",
      shortName: "冷漠型",
      shortNameEn: "Rejecting",
      description:
        "他們的表現讓人懷疑為何當初會想要組家庭。不論輕微或嚴重，都不喜歡心靈親密感，也不喜歡孩子打擾；無法容忍他人需求，對此頤指氣使、大發雷霆，或是孤立自己完全不參與家庭生活。較輕微者會參與固定的家庭活動，但還是沒什麼互動，只想不受打擾做自己的事。",
      descriptionEn:
        "Their behavior makes you wonder why they wanted a family in the first place. Whether mildly or severely affected, they dislike emotional closeness and don't want to be bothered by children. They can't tolerate other people's needs, and respond by ordering people around, flying into a rage, or cutting themselves off from family life. Those with milder traits may join regular family activities but still interact little, and just want to be left alone to do their own thing.",
    },
  ],
  // 題目依主題分組，順序就是畫面順序。
  // single 為 true 的主題是單選：選項描述的是同一件事的不同程度。
  groups: [
    {
      title: "同理心",
      titleEn: "Empathy",
      single: true,
      questions: [
        {
          id: "20",
          text: "同理心有限。",
          textEn: "Has limited empathy.",
          types: ["negative"],
        },
        {
          id: "2",
          text: "缺乏同理心。",
          textEn: "Lacks empathy.",
          types: ["neuroticism", "emotional"],
        },
        {
          id: "30",
          text: "毫無同理心。",
          textEn: "Has no empathy at all.",
          types: ["indifferent"],
        },
      ],
    },
    {
      title: "溝通",
      titleEn: "Communication",
      single: true,
      questions: [
        {
          id: "22",
          text: "只做有限度溝通，大部分時間都在談自己。",
          textEn: "Communicates only in a limited way, mostly talking about themselves.",
          types: ["negative"],
        },
        {
          id: "5",
          text: "絕對不做雙向溝通，開口閉口只談自己。",
          textEn: "Never has a two-way conversation; only ever talks about themselves.",
          types: ["neuroticism", "emotional"],
        },
        {
          id: "33",
          text: "絕少溝通。",
          textEn: "Rarely communicates at all.",
          types: ["indifferent"],
        },
      ],
    },
    {
      title: "修復感情",
      titleEn: "Repairing relationships",
      single: true,
      questions: [
        {
          id: "23",
          text: "修復感情的技巧有限。",
          textEn: "Has limited skills for repairing relationships.",
          types: ["negative"],
        },
        {
          id: "7",
          text: "毫無修復感情的技巧可言。",
          textEn: "Has no skills at all for repairing relationships.",
          types: ["neuroticism", "emotional", "indifferent"],
        },
      ],
    },
    {
      title: "情緒與責任",
      titleEn: "Emotions and responsibility",
      single: false,
      questions: [
        {
          id: "8",
          text: "容易激動、欠考慮。",
          textEn: "Gets worked up easily and acts without thinking.",
          types: ["neuroticism", "emotional"],
        },
        {
          id: "10",
          text: "突然暴怒或打斷別人說話。",
          textEn: "Suddenly explodes in anger or interrupts others.",
          types: ["emotional"],
        },
        {
          id: "11",
          text: "情緒激烈讓人害怕、恐懼。",
          textEn: "Has intense emotions that frighten others.",
          types: ["emotional"],
        },
        {
          id: "34",
          text: "容易激動，會攻擊、辱罵人。",
          textEn: "Gets worked up easily and attacks or insults people.",
          types: ["indifferent"],
        },
        {
          id: "37",
          text: "經常表現冷漠或生氣。",
          textEn: "Is often cold or angry.",
          types: ["indifferent"],
        },
        {
          id: "39",
          text: "喜歡嘲弄、趕人。",
          textEn: "Likes to mock people or drive them away.",
          types: ["indifferent"],
        },
        {
          id: "14",
          text: "把自己當成是受害者。",
          textEn: "Sees themselves as the victim.",
          types: ["emotional"],
        },
        {
          id: "13",
          text: "喜歡裝做一切都不是他們造成的。",
          textEn: "Likes to act as if nothing is their doing.",
          types: ["emotional"],
        },
        {
          id: "6",
          text: "不懂自我反省。",
          textEn: "Doesn't know how to self-reflect.",
          types: ["neuroticism", "negative", "emotional", "indifferent"],
        },
      ],
    },
    {
      title: "自我與掌控",
      titleEn: "Self and control",
      single: false,
      questions: [
        {
          id: "1",
          text: "只顧自己的需求。",
          textEn: "Cares only about their own needs.",
          types: ["neuroticism", "negative", "emotional", "indifferent"],
        },
        {
          id: "40",
          text: "覺得自己鶴立雞群。",
          textEn: "Feels they stand above everyone else.",
          types: ["indifferent"],
        },
        {
          id: "19",
          text: "以為自己最行。",
          textEn: "Thinks they are the most capable.",
          types: ["neuroticism"],
        },
        {
          id: "29",
          text: "自以為圓融、好脾氣。",
          textEn: "Thinks of themselves as easygoing and good-tempered.",
          types: ["negative"],
        },
        {
          id: "18",
          text: "喜歡掌控全局。",
          textEn: "Likes to be in control of everything.",
          types: ["neuroticism"],
        },
        {
          id: "28",
          text: "喜歡由別人來掌控全局或是扮黑臉。",
          textEn: "Prefers to let others be in control or play the bad guy.",
          types: ["negative"],
        },
        {
          id: "15",
          text: "有苛刻的標準，事事要求完美。",
          textEn: "Has harsh standards and demands perfection in everything.",
          types: ["neuroticism"],
        },
        {
          id: "16",
          text: "完全以目標導向忙碌，且目光如豆、以管窺天。",
          textEn: "Is busy and entirely goal-driven, with a very narrow, short-sighted view.",
          types: ["neuroticism"],
        },
      ],
    },
    {
      title: "親近與界線",
      titleEn: "Closeness and boundaries",
      single: false,
      questions: [
        {
          id: "35",
          text: "太過疏遠。",
          textEn: "Is too distant.",
          types: ["indifferent"],
        },
        {
          id: "9",
          text: "要不太過親近、要不就太過疏遠。",
          textEn: "Is either too close or too distant.",
          types: ["neuroticism", "negative", "emotional"],
        },
        {
          id: "21",
          text: "偶爾會在情感上親近。",
          textEn: "Is occasionally emotionally close.",
          types: ["negative"],
        },
        {
          id: "4",
          text: "具防禦性的拒絕親近。",
          textEn: "Defensively pushes closeness away.",
          types: ["neuroticism", "emotional"],
        },
        {
          id: "3",
          text: "過分涉入且不懂尊重界線。",
          textEn: "Is overinvolved and doesn't know how to respect boundaries.",
          types: ["neuroticism", "negative", "emotional"],
        },
        {
          id: "31",
          text: "有任何人都不准逾越的界線。",
          textEn: "Has boundaries that no one is allowed to cross.",
          types: ["indifferent"],
        },
        {
          id: "32",
          text: "似乎不與人交流且帶有敵意。",
          textEn: "Seems withdrawn and hostile.",
          types: ["indifferent"],
        },
      ],
    },
    {
      title: "對待孩子",
      titleEn: "Treatment of the child",
      single: false,
      questions: [
        {
          id: "24",
          text: "必要時會體貼細心。",
          textEn: "Can be kind and considerate when needed.",
          types: ["negative"],
        },
        {
          id: "25",
          text: "和藹可親，但不具保護能力。",
          textEn: "Is warm and kind, but unable to protect the child.",
          types: ["negative"],
        },
        {
          id: "27",
          text: "關愛孩子，卻不會為孩子挺身而出。",
          textEn: "Loves their child, but won't stand up for them.",
          types: ["negative"],
        },
        {
          id: "26",
          text: "抱持放任心態，裝做一切沒事。",
          textEn: "Takes a hands-off attitude and pretends nothing is wrong.",
          types: ["negative"],
        },
        {
          id: "17",
          text: "把育兒當成計畫任務，完全不管孩子的需求。",
          textEn: "Treats parenting as a project and completely ignores the child's needs.",
          types: ["neuroticism"],
        },
        {
          id: "12",
          text: "期望孩子安慰他們，卻不曾顧及孩子的需求。",
          textEn: "Expects the child to comfort them, but never considers the child's needs.",
          types: ["emotional"],
        },
        {
          id: "38",
          text: "覺得孩子很煩，完全不想靠近。",
          textEn: "Finds the child annoying and doesn't want to be near them at all.",
          types: ["indifferent"],
        },
        {
          id: "36",
          text: "忽視自己的孩子，甚或看到孩子就冒火。",
          textEn: "Ignores their child, or even gets angry at the sight of them.",
          types: ["indifferent"],
        },
      ],
    },
  ],
};

// 所有題目（不分組）
quizData.questions = quizData.groups.flatMap((group) => group.questions);
