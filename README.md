# 訂閱明白 v2

幫你看懂訂閱條款：扣款、取消、退款與個資風險，一眼看清楚，還會算出最晚取消日。

這個專案有兩個部分：

| 部分 | 位置 | 說明 |
|---|---|---|
| 網站版 | `index.html` | 單一 HTML 檔。貼上條款分析、條款庫、問條款、最晚取消日、方案比較。截圖讀字和請 Claude 回答只有放在 claude.ai Artifact 上才有，在本機打開時會自動改用規則分析 |
| Chrome 擴充功能 | `extension/` | 在訂閱頁旁的側邊欄直接分析，不用複製貼上。安裝方式見 [extension/README.md](extension/README.md) |

## 組員快速安裝擴充功能

1. 下載這個 repo（Code → Download ZIP 後解壓縮，或 `git clone`）
2. Chrome 網址列輸入 `chrome://extensions`，打開右上角「開發人員模式」
3. 按「載入未封裝項目」，選 `extension` 資料夾
4. 按工具列的拼圖圖示，把「訂閱明白」釘選起來

更新：`git pull`（或重新下載），再到 `chrome://extensions` 按擴充功能上的重新載入（↻）。
解壓縮後的資料夾不要刪掉或搬走，Chrome 是直接從那裡讀檔。

## 本機預覽網站版

```
python -m http.server 8790
```

再打開 http://localhost:8790/ 。擴充功能的側邊欄也可以不安裝就預覽：
http://localhost:8790/extension/sidepanel.html?url=https://www.netflix.com/

## 修改分析規則或條款庫

規則和條款庫寫在 `index.html`。改完之後執行：

```
cd extension
python build_engine.py
```

會重新產生 `extension/engine.js`，讓擴充功能跟網站版一致。

## 條款檢查報告

`條款檢查/` 資料夾放每週自動檢查條款庫網站有沒有改條款的報告（有改動時才需要更新條款庫）。

## 注意

- 分析是在瀏覽器裡用規則比對，頁面文字不會上傳。
- 條款庫是用自己的話整理的摘要，只引用短句，以官方條款為準；整理日期寫在條款庫裡。
- 結果僅供閱讀條款時參考，不構成法律意見。消費爭議可撥 1950。
