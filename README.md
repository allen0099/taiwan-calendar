# 台灣政府行事曆 API

![Update Calendar](https://github.com/allen0099/taiwan-calendar/workflows/Update%20Taiwan%20Calendar/badge.svg)

把[中華民國政府行政機關辦公日曆表](https://data.gov.tw/dataset/14718)轉成 JSON，包含國定假日、補假與補班日。資料自 2017 年起，每月自動更新，透過 GitHub Pages 免費提供。

線上月曆與說明：<https://allen0099.github.io/taiwan-calendar/>

## 使用方式

基礎網址：`https://allen0099.github.io/taiwan-calendar`

| 端點 | 內容 |
| --- | --- |
| `/index.json` | 所有可用的年月 |
| `/YYYY/MM.json` | 單一月份，例如 `/2025/10.json` |
| `/YYYY/all.json` | 整年，例如 `/2025/all.json` |

```js
const res = await fetch('https://allen0099.github.io/taiwan-calendar/2025/10.json');
const { holidays } = await res.json();

const day = holidays.find(d => d.date === '20251010');
console.log(day.isHoliday, day.name); // true '國慶日'
```

## 資料格式

月份檔的 `holidays` 包含該月每一天，不只放假日。整年檔則把各月份放在 `months` 陣列，每個元素有 `month` 與 `holidays`。

| 欄位 | 說明 |
| --- | --- |
| `date` | 日期，YYYYMMDD 格式的字串 |
| `isHoliday` | 當天是否放假，週末和國定假日都算 |
| `isWeekend` | 是否為週六或週日；若為 `true` 而 `isHoliday` 為 `false`，就是補班日 |
| `isSpecialHoliday` | 是否為國定假日或補假，不含一般週末 |
| `name`、`description` | 官方備註，兩者內容相同，沒有備註時為空字串 |

完整型別定義見 [`src/types.ts`](src/types.ts)。

## 本地開發

需要 Node.js 22+ 與 pnpm。

```bash
pnpm install
pnpm run fetch             # 抓取資料，輸出到 public/
DEBUG=true pnpm run fetch  # 顯示除錯訊息
pnpm run lint
pnpm run test
```

## 自動更新

GitHub Actions 會在每月 1 號、推送到 `master` 或手動觸發時抓取資料，並部署到 `gh-pages` 分支。同一年度有修正版時採用最新的修正版。任何年度下載失敗或資料不完整時不會部署，線上保留上次的資料。

## 授權

- **程式碼**：MIT License，見 [LICENSE](LICENSE)。
- **資料**：來自行政院人事行政總處，依[政府資料開放授權條款](https://data.gov.tw/license)釋出，與 CC BY 4.0 相容。使用時請標示來源，詳見 [LICENSE_NOTICE.md](LICENSE_NOTICE.md)。
- **網頁字型**：SIL Open Font License，見 [public/fonts/OFL.txt](public/fonts/OFL.txt)。

本 API 僅供參考，正式資料請以[行政院人事行政總處](https://www.dgpa.gov.tw/)公告為準。
