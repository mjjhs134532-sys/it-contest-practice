# 資訊科技競賽練習

讓學生直接在瀏覽器用 **Blockly** 或 **Scratch 風格** 積木寫程式，練習資訊科技競賽題目，系統自動評測。

- 124 題，分成 5 個難度：入門（輸入輸出）、基礎（if/else）、進階（迴圈）、挑戰（字串與清單）、高手（演算法綜合）
- 其中 89 題「🏆 競賽題型」改寫自 [bDesigner 資訊競賽練習平台](https://bdesigner.star-kids.info/blockly2/index.php) 收錄的歷屆題目
- 每題都有「💡 一鍵解答」，附解題思路與積木註解，全部用測資驗證過
- 教師帳號（預設 許老師：`teacher` / `teacher123`）：新增學生帳號、班級總覽、學習矩陣、題目統計、學生學習歷程、題目管理、一鍵解答開放設定
- 學生帳號：題目練習、提交評測、自己的學習紀錄
- 沒有登入也可以瀏覽題目內容，登入後才能練習

## 兩種使用方式

| | `server/`（正式版） | `docs/`（GitHub Pages 版） |
|---|---|---|
| 需要 | PHP 7.4+ 與 pdo_sqlite（學校主機、XAMPP、NAS） | 不需要伺服器 |
| 帳號與紀錄 | 存在伺服器，全班共用，教師看得到學生歷程 | 只存在各自的瀏覽器 |
| 解答 | 由伺服器提供，網頁原始碼看不到 | 寫在網頁裡 |
| 適合 | 全班正式使用 | 試用、自己練習 |

### 正式版安裝
把 `server/` 資料夾整個放到 PHP 主機（例如 `htdocs/it-contest/`），確認 `server/data` 可寫入，用瀏覽器開啟即可。第一次開啟會自動建立 `data/oj.sqlite` 並匯入題庫。詳見 [server/README.md](server/README.md)。

### GitHub Pages
在 GitHub 的 **Settings → Pages** 選擇 `main` 分支的 `/docs` 資料夾即可上線。

## 專案結構

```
src/        網頁（index.html）、共用積木定義（blocks.js）、後端（api.php）
tools/      題庫與一鍵解答原始檔、建置程式
  build_problems.js  產生題庫並用全部測資驗證每一份解答
  sol_basic.js / p_bd.js  參考解答（JavaScript 子集，自動轉成積木）
  notes.js           解答的解題思路與註解
  build.js           產生 server/ 與 docs/
data/       產生出來的題庫 problems.json
server/     建置結果：正式版
docs/       建置結果：GitHub Pages 版
```

## 修改後重新建置

```bash
npm install
npm run build
```

`build_problems.js` 會把每份參考解答轉成積木、執行全部測資，有任何一題不通過就會停止。
