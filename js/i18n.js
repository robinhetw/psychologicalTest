// 中英文切換。要在 <head> 載入，英文版才不會先閃過中文。
// - 固定文字：中文寫在 HTML 裡，英文寫在下面的 staticEn，用 data-i18n 的名稱對應
// - 程式產生的文字：寫在 messages
// - 題目與類型：寫在 quizData.js，英文欄位的名稱以 En 結尾
const i18n = (function () {
  const storageKey = "psychologicalTest.language";
  const htmlLang = { __proto__: null, zh: "zh-Hant-TW", en: "en" };

  const staticEn = {
    home: "Home",
    logoAlt: "Heart home",

    indexTitle: "Emotionally Immature Parents Quiz",
    indexDescription:
      "Choose the descriptions that fit your parent and see how closely they match four types of emotionally immature parents described in a book. For self-reflection only, not a diagnosis.",
    heroTitle:
      "Understanding Emotionally Immature Parents<br>Breaking Free from Emotional Loneliness",
    start: "Start the quiz",
    wallAlt: "A person facing a wall, seen from behind",
    introTitle: "Have you ever felt lonely around your parents?",
    introTypes:
      "Parents who leave their children feeling insecure can be grouped by degree into four types: emotional, driven, passive, and rejecting. Each type undermines a child's sense of security in a different way, but none of the four can empathize with their children or offer steady emotional support, and all are, at heart, not sensitive enough. Keep in mind that each type is a continuum, ranging from mild to severe.",
    introEffects:
      "Some cases suggest that a lack of emotional connection between parent and child can carry into adult life, making the child more prone to loneliness and insecurity later on, or drawing them into the same relationship difficulties as an adult.",
    aboutTitle: "Look at how your parent relates to you",
    aboutText:
      "Think carefully about your experiences with one of your parents, and choose the traits below that fit best. Remember that any type can show emotional traits under stress. Traits all four types may share include self-absorption, a lack of empathy, disregard for boundaries, resistance to emotional closeness, poor communication, unwillingness to self-reflect, refusal to repair relationships, intense emotional reactions, impulsiveness, and an inability to sustain emotional closeness.",
    lightAlt: "Silhouette of a person standing in front of vertical light tubes",
    quizTitle: "Choose the descriptions that fit",
    quizNote:
      "These items are adapted from the book <i>Adult Children of Emotionally Immature Parents</i>. They are for self-reflection only; they are not a psychological diagnosis and cannot replace a professional assessment. Your answers stay in your browser. If you feel uncomfortable at any point, you can stop.",
    countBefore: "Selected:",
    countAfter: "",
    reset: "Clear",
    submit: "See results",

    resultsTitle: "Your Results | Emotionally Immature Parents Quiz",
    resultsDescription:
      "See how closely the descriptions you chose match four types of emotionally immature parents described in a book. For self-reflection only, not a diagnosis.",
    resultsHero: "Your Results",
    emptyTitle: "No results yet",
    goToQuiz: "Go to the quiz",
    traitsTitle: "Traits you selected",
    closing:
      "This quiz shows how closely your answers match four sets of traits. It does not mean your parent is necessarily like this. The book describes these emotionally immature parents as self-absorbed and not very sensitive, and so unable to nourish their children emotionally.<br>The book also says that their lack of empathy makes communication and emotional connection difficult. They fear genuine feelings and gain comfort by controlling others.<br>They leave children feeling that their inner world is overlooked and not understood. Everyone has to go along with them, and being around them is exhausting. They are also unable to build a two-way relationship.",
    retake: "Retake the quiz",
    helpTitle: "If you'd like to talk to someone (hotlines in Taiwan)",
    help1925: "1925 Mental health support",
    help1995: "1995 Lifeline",
    help1980: "1980 Teacher Chang",
    help113: "113 Protection hotline",
    source:
      "Information and quiz items are adapted from the Traditional Chinese edition of <i>Adult Children of Emotionally Immature Parents</i> by Lindsay C. Gibson. The English text is this site's own translation, not the book's original wording. If you need psychological or medical care, please consult a qualified professional. This site was made as a coding exercise.",
  };

  const messages = {
    zh: {
      none: "都不符合",
      hintSingle: "選最接近的一項",
      hintMultiple: "可複選，沒有可跳過",
      nothingSelected: "請至少選一項符合的描述，再查看結果。",
      cannotSave:
        "瀏覽器目前不允許儲存資料，無法顯示結果。請調整瀏覽器設定後再試一次。",
      closest: (names, percent) => `最接近：${names.join("、")} ${percent}%`,
      allTied: (percent) => `四種類型的比例相同：${percent}%`,
      resultNote: (count) =>
        `你選了 ${count} 項描述。百分比是各類型的特徵中，你選的比例；長條填滿代表 100%。這是整理過的觀察，不是對任何人的診斷。`,
      matched: (matched, total) => `${total} 項特徵中選了 ${matched} 項`,
      noResult: "選出符合的描述之後，就能在這裡看到整理好的結果。",
      cannotLoad:
        "瀏覽器目前不允許儲存資料，所以讀不到作答內容。請調整瀏覽器設定後再試一次。",
    },
    en: {
      none: "None of these",
      hintSingle: "Choose the closest one",
      hintMultiple: "Choose any that fit, or skip",
      nothingSelected:
        "Please choose at least one description before viewing your results.",
      cannotSave:
        "Your browser is blocking storage, so results can't be shown. Please change your browser settings and try again.",
      closest: (names, percent) =>
        `Closest match: ${names.join(", ")} ${percent}%`,
      allTied: (percent) => `All four types match equally: ${percent}%`,
      resultNote: (count) =>
        `You selected ${count} ${count === 1 ? "description" : "descriptions"}. Each percentage is the share of that type's traits you selected; a full bar means 100%. This is a summary of your observations, not a diagnosis of anyone.`,
      matched: (matched, total) => `${matched} of ${total} traits selected`,
      noResult: "Once you choose the descriptions that fit, your results will appear here.",
      cannotLoad:
        "Your browser is blocking storage, so your answers can't be read. Please change your browser settings and try again.",
    },
  };

  const root = document.documentElement;
  const staticZh = {};
  const listeners = [];
  let lang = readSaved() || "zh";

  function readSaved() {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved in htmlLang ? saved : null;
    } catch (error) {
      return null;
    }
  }

  function save() {
    try {
      localStorage.setItem(storageKey, lang);
    } catch (error) {
      // 無法儲存時，只在這一頁生效
    }
  }

  // 網址加上 ?lang=en 或 ?lang=zh 可指定語言，方便分享連結
  function readUrl() {
    const url = new URL(window.location.href);
    const requested = url.searchParams.get("lang");
    if (!(requested in htmlLang)) return;
    lang = requested;
    save();
    // 記住之後就從網址拿掉，否則重新整理會蓋過使用者後來的切換
    if (readSaved() !== lang) return;
    url.searchParams.delete("lang");
    try {
      history.replaceState(history.state, "", url);
    } catch (error) {
      // 瀏覽器不允許改網址時，保留原網址
    }
  }

  // read、write 決定文字放在元素內容還是屬性
  function translate(attribute, read, write) {
    document.querySelectorAll(`[${attribute}]`).forEach((element) => {
      const key = element.getAttribute(attribute);
      if (!(key in staticZh)) staticZh[key] = read(element);
      write(element, lang === "en" ? staticEn[key] : staticZh[key]);
    });
  }

  function apply() {
    root.lang = htmlLang[lang];
    translate(
      "data-i18n",
      (element) => element.innerHTML,
      (element, text) => (element.innerHTML = text)
    );
    ["alt", "content"].forEach((name) =>
      translate(
        `data-i18n-${name}`,
        (element) => element.getAttribute(name),
        (element, text) => element.setAttribute(name, text)
      )
    );

    // 按鈕顯示的是「會切換成的語言」
    const toggle = document.getElementById("langToggle");
    toggle.textContent = lang === "en" ? "中文" : "English";
    toggle.lang = lang === "en" ? htmlLang.zh : htmlLang.en;
    toggle.hidden = false;
  }

  function setLang(next) {
    lang = next;
    apply();
    listeners.forEach((listener) => listener());
  }

  readUrl();
  root.lang = htmlLang[lang];
  if (lang === "en") root.classList.add("isTranslating");

  document.addEventListener("DOMContentLoaded", () => {
    apply();
    root.classList.remove("isTranslating");
    document.getElementById("langToggle").addEventListener("click", () => {
      setLang(lang === "en" ? "zh" : "en");
      save();
    });
  });

  // 從快取返回時，語言可能已經在另一頁切換過
  window.addEventListener("pageshow", (event) => {
    const saved = readSaved();
    if (event.persisted && saved && saved !== lang) setLang(saved);
  });

  return {
    // 程式產生的文字；有參數的句子會帶入參數
    t(key, ...values) {
      const message = messages[lang][key];
      return typeof message === "function" ? message(...values) : message;
    },
    // 取出題庫資料目前語言的欄位，例如 pick(question, "text")
    pick(item, field) {
      return lang === "en" ? item[field + "En"] : item[field];
    },
    onChange(listener) {
      listeners.push(listener);
    },
  };
})();
