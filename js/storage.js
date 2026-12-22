// 作答紀錄：只在 localStorage 存「已勾選的題目 id」，分數由結果頁計算。
const selectionStore = {
  key: "psychologicalTest.selectedIds",

  // 舊版網站留下的紀錄
  legacyKeys: [
    "newEmotional",
    "newNeuroticism",
    "newNegative",
    "newIndifferent",
    "RoundNewEmotional",
    "RoundNewNeuroticism",
    "RoundNewNegative",
    "RoundNewIndifferent",
  ],

  // 回傳是否儲存成功（瀏覽器可能停用儲存功能）
  save(ids) {
    try {
      localStorage.setItem(this.key, JSON.stringify(ids));
      return true;
    } catch (error) {
      return false;
    }
  },

  // ids 只會包含題庫裡有的題目；內容損毀時視為沒有作答
  load() {
    let raw;
    try {
      raw = localStorage.getItem(this.key);
    } catch (error) {
      return { available: false, ids: [] };
    }

    let saved;
    try {
      saved = JSON.parse(raw);
    } catch (error) {
      saved = null;
    }
    if (!Array.isArray(saved)) saved = [];

    const ids = quizData.questions
      .map((question) => question.id)
      .filter((id) => saved.includes(id));
    return { available: true, ids };
  },

  clear() {
    try {
      [this.key, ...this.legacyKeys].forEach((key) =>
        localStorage.removeItem(key)
      );
    } catch (error) {
      // 無法使用儲存功能時，本來就沒有紀錄可清
    }
  },
};
