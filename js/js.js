// 首頁測驗表單
(function () {
  const form = document.getElementById("quizForm");
  // picTest.html 也會載入這支檔案，但沒有測驗表單
  if (!form) return;

  const groupsElement = document.getElementById("quizGroups");
  const countElement = document.getElementById("quizCount");
  const messageElement = document.getElementById("quizMessage");
  let messageKey = null;

  // 記下訊息名稱，切換語言時才能換成另一種語言
  function showMessage(key) {
    messageKey = key;
    messageElement.textContent = key ? i18n.t(key) : "";
  }

  // question 為 null 時是單選主題的「都不符合」
  function createOption(question, group) {
    const label = document.createElement("label");
    label.className = question ? "quizOption" : "quizOption quizOption--none";

    const input = document.createElement("input");
    input.type = group.single ? "radio" : "checkbox";
    input.className = "quizOption__input";
    input.name = group.title;
    input.value = question ? question.id : "";
    if (question) {
      input.id = "question" + question.id;
    } else {
      input.defaultChecked = true;
    }

    const text = document.createElement("span");
    text.className = "quizOption__text";
    text.textContent = question
      ? i18n.pick(question, "text")
      : i18n.t("none");

    label.append(input, text);
    return label;
  }

  function createGroup(group) {
    const column = document.createElement("div");
    column.className = group.single
      ? "col-lg-4 quizGroup"
      : "col-md-6 quizGroup";

    const panel = document.createElement("fieldset");
    panel.className = "quizGroup__panel";

    const legend = document.createElement("legend");
    legend.className = "quizGroup__legend";
    const title = document.createElement("h3");
    title.className = "quizGroup__title";
    title.textContent = i18n.pick(group, "title");
    const hint = document.createElement("span");
    hint.className = "quizGroup__hint";
    hint.textContent = i18n.t(
      group.single ? "hintSingle" : "hintMultiple"
    );
    legend.append(title, hint);

    panel.append(
      legend,
      ...group.questions.map((question) => createOption(question, group))
    );
    if (group.single) panel.append(createOption(null, group));
    column.append(panel);
    return column;
  }

  function renderQuestions() {
    groupsElement.replaceChildren(...quizData.groups.map(createGroup));
  }

  // 「都不符合」的 value 是空字串，不算入選擇
  function getSelectedIds() {
    return Array.from(
      form.querySelectorAll(".quizOption__input:checked"),
      (input) => input.value
    ).filter(Boolean);
  }

  function updateCount() {
    countElement.textContent = getSelectedIds().length;
  }

  // 把勾選記在這筆瀏覽紀錄上，重新整理或按「上一頁」回來時才能還原
  function rememberSelection() {
    history.replaceState({ selectedIds: getSelectedIds() }, "");
  }

  function restoreSelection() {
    setSelectedIds((history.state && history.state.selectedIds) || []);
  }

  function setSelectedIds(ids) {
    const inputs = form.querySelectorAll(".quizOption__input");
    // 先回到預設（單選主題為「都不符合」），再套用紀錄
    inputs.forEach((input) => {
      input.checked = input.defaultChecked;
    });
    inputs.forEach((input) => {
      if (ids.includes(input.value)) input.checked = true;
    });
  }

  renderQuestions();
  form.hidden = false;

  form.addEventListener("change", () => {
    showMessage(null);
    rememberSelection();
    updateCount();
  });

  form.addEventListener("reset", () => {
    showMessage(null);
    // reset 事件觸發時欄位還沒清空，等清空後再處理
    setTimeout(() => {
      rememberSelection();
      updateCount();
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const ids = getSelectedIds();
    if (ids.length === 0) {
      showMessage("nothingSelected");
      return;
    }
    if (!selectionStore.save(ids)) {
      showMessage("cannotSave");
      return;
    }
    rememberSelection();
    window.location.href = "results.html";
  });

  // 切換語言時重畫題目，保留已選的答案
  i18n.onChange(() => {
    const ids = getSelectedIds();
    renderQuestions();
    setSelectedIds(ids);
    showMessage(messageKey);
  });

  // 頁內連結（例如「開始測驗」）會產生或取代瀏覽紀錄，要把勾選補記上去
  ["hashchange", "popstate"].forEach((type) => {
    window.addEventListener(type, rememberSelection);
  });

  // 從快取返回時畫面本來就保有勾選，只需要重新計數
  window.addEventListener("pageshow", (event) => {
    if (!event.persisted) restoreSelection();
    updateCount();
  });
})();
