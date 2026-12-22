// 測驗結果頁
(function () {
  const contentElement = document.getElementById("resultContent");
  const emptyElement = document.getElementById("resultEmpty");
  const emptyTextElement = document.getElementById("resultEmptyText");
  const headlineElement = document.getElementById("resultHeadline");
  const noteElement = document.getElementById("resultNote");
  const cardsElement = document.getElementById("resultCards");
  const traitsElement = document.getElementById("resultTraits");
  const retakeButton = document.getElementById("retakeButton");

  const questions = quizData.questions;

  function createElement(tag, className, text) {
    const element = document.createElement(tag);
    element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  // 各類型的百分比，由高到低；同分時維持題庫裡的類型順序
  function scoreTypes(ids) {
    return quizData.types
      .map((type) => {
        const items = questions.filter((q) => q.types.includes(type.key));
        const matched = items.filter((q) => ids.includes(q.id)).length;
        return {
          ...type,
          matched,
          total: items.length,
          percent: Math.round((matched / items.length) * 100),
        };
      })
      .sort((a, b) => b.percent - a.percent);
  }

  function createCard(score, isTop) {
    const card = createElement(
      "li",
      isTop ? "resultCard resultCard--top" : "resultCard"
    );

    const header = createElement("div", "resultCard__header");
    header.append(
      createElement("h3", "resultCard__name", i18n.pick(score, "name")),
      createElement("p", "resultCard__percent", score.percent + "%")
    );

    // 長條只是把上面的數字畫出來，不需要讓螢幕閱讀器重複念
    const track = createElement("div", "resultCard__track");
    track.setAttribute("aria-hidden", "true");
    const bar = createElement("div", "resultCard__bar");
    bar.style.width = score.percent + "%";
    track.append(bar);

    card.append(
      header,
      track,
      createElement(
        "p",
        "resultCard__matched",
        i18n.t("matched", score.matched, score.total)
      ),
      createElement(
        "p",
        "resultCard__description",
        i18n.pick(score, "description")
      )
    );
    return card;
  }

  function renderResult(ids) {
    const scores = scoreTypes(ids);
    const highest = scores[0].percent;
    const top = scores.filter((score) => score.percent === highest);
    const allTied = top.length === scores.length;

    headlineElement.textContent = allTied
      ? i18n.t("allTied", highest)
      : i18n.t(
          "closest",
          top.map((score) => i18n.pick(score, "shortName")),
          highest
        );
    noteElement.textContent = i18n.t("resultNote", ids.length);

    cardsElement.replaceChildren(
      ...scores.map((score) =>
        createCard(score, !allTied && score.percent === highest)
      )
    );
    traitsElement.replaceChildren(
      ...questions
        .filter((question) => ids.includes(question.id))
        .map((question) =>
          createElement(
            "li",
            "resultTraits__item",
            i18n.pick(question, "text")
          )
        )
    );
  }

  function render() {
    const { available, ids } = selectionStore.load();
    const hasResult = ids.length > 0;

    contentElement.hidden = !hasResult;
    retakeButton.hidden = !hasResult;
    emptyElement.hidden = hasResult;

    if (hasResult) {
      renderResult(ids);
    } else {
      emptyTextElement.textContent = i18n.t(
        available ? "noResult" : "cannotLoad"
      );
    }
  }

  retakeButton.addEventListener("click", () => {
    selectionStore.clear();
    window.location.href = "index.html#quiz";
  });

  // 從快取返回這一頁時也重新讀取，避免顯示已清除的結果
  window.addEventListener("pageshow", render);
  i18n.onChange(render);
})();
