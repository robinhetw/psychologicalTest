# psychological-test

情感缺失父母心理測驗：選出符合的描述，查看與書中四種父母類型的相近程度。題目整理自《假性孤兒：他們不是不愛我，但我就是感受不到》，僅供自我探索與程式練習，不是心理診斷。

## 使用方式

純靜態網站，直接用瀏覽器開啟 `index.html` 即可。

## 檔案說明

- `index.html`：首頁與測驗；`results.html`：測驗結果
- `js/quizData.js`：40 題（依主題分組，部分主題為單選）與四種類型的資料，要改文字或分類改這裡
- `js/i18n.js`：中英文切換與介面文字；網址加上 `?lang=en` 可直接開啟英文版
- `js/storage.js`：作答紀錄的存取（只存在瀏覽器的 localStorage）
- `js/js.js`、`js/results.js`：測驗頁與結果頁的程式
- `picTest.html`：舊版結果頁，保留作為紀錄

## 修改樣式

樣式寫在 `sass/`，請不要直接改 `css/style.css`。

```
npm install
npm run build:sass   # 編譯一次
npm run watch:sass   # 存檔時自動編譯
```
