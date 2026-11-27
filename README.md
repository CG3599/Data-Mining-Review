# Data-Mining-Review

繁體中文資料探勘課程複習網站。

- 網站：https://cg3599.github.io/Data-Mining-Review/
- Week 10：https://cg3599.github.io/Data-Mining-Review/#week-10

## Week 10 教材對照

|課程區塊|原始教材|PDF 頁數|
|---|---|---:|
|分類實務與模型評估|[DM_week10.pdf](lectures/DM_week10.pdf)|50|
|LIBSVM 操作與驗證|[DM_week10_libsvm.pdf](lectures/DM_week10_libsvm.pdf)|13|
|推薦系統|[DM_recommendation.pdf](lectures/DM_recommendation.pdf)|73|
|社群網路探勘|[DM_social_network.pdf](lectures/DM_social_network.pdf)|71|

共 207 頁，每頁包含繁體中文講解、原檔頁碼連結、可展開原圖及獨立筆記。公式、圖表推演與例題依教材整理；補充計算、教材疑義與自編例子於文內標示。分類講義 PDF 第 21–50 頁的頁腳標號為 22–51，網站使用實際 PDF 頁序。

四份教材 SHA-256 與頁數見 `week10-sources.json`。逐頁資料位於 `week10-classification.js`、`week10-libsvm.js`、`week10-recommendation.js`、`week10-social.js`；`week10.js` 組合四個課程區塊，`week10-view.js` 提供講義範圍內的頁碼跳轉與呈現。舊週次內容及儲存鍵保留。

單頁連結格式：`#week-10/m-DM_recommendation/p44`。章節舊連結 `#week-10/p1` 到 `p4` 繼續可用。

## 本機預覽與驗證

此站為靜態網站，不需要編譯。以任意靜態 HTTP server 提供倉庫根目錄即可。以 Node.js 執行 `node checks/week10-data.cjs` 可驗證 207 頁連續性、來源雜湊、原圖存在與公式語法。

瀏覽器驗證涵蓋四區塊、頁碼跳轉、單頁直達、個人筆記及已讀狀態重新載入保存、手機版面、207 張原圖，以及原有 Week 1、2、4、6、7、9 的章節閱讀與頁碼跳轉。

## Week 10 輔助圖解

新增 18 張 SVG 教學圖表與 1 個互動 ROC 示範，位於對應頁面講解旁，並提供圖解索引。圖表清楚區分教材數據重繪與自編示意；原有 207 頁文字不變。資料與呈現位於 `week10-figures.js`，圖檔位於 `figures/week10-examples/`。執行 `node checks/week10-figures.cjs` 可驗證圖檔與 ROC 計數。

## Week 1–9 補充圖解

現有教材週次各新增 5 張 SVG，共 30 張；另於 Week 2 P.52、Week 9 P.12 加入變異數與 k-NN 互動示例。原有課程文字、PDF、筆記與進度儲存不變。Week 3、5、8 無現有教材，未新增課程內容。

|週次|補充圖解頁數|
|---|---|
|Week 1|23、28、49、52、64|
|Week 2|28、33、52、60、71|
|Week 4|10、27、36、42、47|
|Week 6|11、23、26、45、55|
|Week 7|38、39、45、59、63|
|Week 9|12、36、41、49、65|

每週「圖解複習」下方提供補充圖解索引；單頁連結如 `#week-9/slide-12` 可直接開啟對應章節。圖檔位於 `figures/course-examples/`，呈現與互動位於 `course-figures.js`。執行 `node checks/course-figures.cjs` 驗證圖檔、週次數量及互動計算。

## Week 10 主題分段

四份教材依內容分成 31 段：分類實務 8 段、LIBSVM 4 段、推薦系統 9 段、社群網路 10 段。分段頁碼定義於 `week10Topics`；每段側欄與閱讀區皆顯示 PDF 頁序範圍，頁數選單只包含該段頁數。207 頁講解與教材不變，單頁連結繼續有效。

原本 `#week-10/p1` 至 `p4` 連到各教材第一段；舊的整份教材已讀紀錄會轉為該教材所有分段已讀。原有整份教材筆記保留在大主題標題旁，各新分段另有筆記。執行 `node checks/week10-sections.cjs` 可驗證分段不重複、不缺頁。

## 匯入格式與瀏覽器快取

舊筆記中的特殊引用、圖片搜尋標記與圖表元件已轉為標準文字、教材連結及 SVG。程式碼區塊正確呈現 `<`、`>`、`&`，保留 HTML 跳脫保護。`node checks/imported-format.cjs` 檢查全份筆記的格式、公式及程式碼呈現。

發布前執行 `node checks/update-asset-versions.cjs`，讓首頁 JS／CSS 連結包含內容雜湊，避免瀏覽器重用舊版檔案。

## Week 10 計算練習

新增 28 題自編計算練習，沿用其他週次的作答與即時判分介面。支援小數、百分比及分數；非整數答案可四捨五入至小數第 3 位。送出後顯示計算步驟，章節標題標示題數。題目依 PDF 檔名與實際頁序識別，避免四份講義相同頁碼混淆。

|教材|題數|頁數|
|---|---:|---|
|分類實務與模型評估|8|7、27、29、30、31、40、43、47|
|LIBSVM 操作與驗證|4|6、7、11、12|
|推薦系統|8|22、40、43、48、50、52、71、72|
|社群網路探勘|8|15、20、42、48、50、55、65、67|

題目資料位於 `week10-drills.js`。執行 `node checks/week10-drills.cjs` 可獨立重算所有答案並驗證頁碼。

## 完整演算法、樹與矩陣推演題

在 Week 2、4、6、7、9、10、11、12 的對應 PDF 頁面新增 80 題完整推演練習，保留原有 89 題，網站目前合計 169 題。

|新增類型|題數|
|---|---:|
|演算法逐步推算|40|
|畫樹與結構建構|20|
|圖表與矩陣推算|20|

題目涵蓋 Binning、Apriori、DHP、FP-Growth、Decision Tree、Naive Bayes、k-NN、SVM、Ensemble、AdaBoost、ROC、Collaborative Filtering、LTM、K-means、PAM、Hierarchical Clustering、MST、BIRCH、DBSCAN、OPTICS、HDBSCAN 與 EM。結構題包含 FP-Tree、Decision Tree、Dendrogram、MST、CF-Tree 與 Condensed Tree。

新表單支援有序步驟、無序集合、選擇與關鍵文字判分，並提供可展開的完整解析。題目資料位於 `algorithm-exercises.js`；`node checks/algorithm-exercises.cjs` 驗證 40／20／20 題數、頁碼及重點覆蓋，`node checks/browser-exercises.cjs` 驗證互動判分、深層連結與手機版面。

## Week 11：分群與階層式方法

依使用者確認的 `DM_week11.pdf`（84 頁）整理，原檔與 SHA-256 位於 `lectures/DM_week11.pdf`、`week11-sources.json`。分享連結標題與週次不符，未將無法讀取的分享回覆當作教材來源。

- 84 頁繁體中文逐頁講解與原始投影片，資料位於 `week11-pages.js`。
- 12 個主題段落，頁碼範圍見 `week11.js`；沿用頁數下拉、側欄提示、個人筆記與閱讀進度。
- 9 張輔助 SVG 與 1 個 linkage 互動比較，資料位於 `week11-figures.js`。
- 20 題自編計算題，資料位於 `week11-drills.js`，含正誤判分與計算步驟。
- 單頁網址如 `#week-11/slide-34`；章節網址如 `#week-11/p30`。

執行 `node checks/week11-data.cjs` 檢查頁序完整性、分段覆蓋、公式語法、來源雜湊、圖檔與獨立重算的練習答案。UI 驗證包含全部 84 頁、20 題正／誤案例、頁碼跳轉、筆記與進度保存、手機版及 Week 9／10 回歸測試。

## 期中考重點整理

`exam.html` 依使用者分享的「期中考準備指南」整理：11 個區塊、30 題英文模擬測驗與中文解析、27 項複習清單，以及公式、圖解與互動計算器。入口位於課程側邊欄。採用原站樣式、章節與主題下拉跳轉、選單閃爍提示、個人筆記與本機閱讀進度。DBSCAN 明確標為考試補充；原 Week 1–11 教材與個人資料鍵值保留。

來源：https://chatgpt.com/share/6b06ff77-3b1c-83ee-b499-1b0ca5a6d345

檢查：`node checks/exam-data.cjs`。
