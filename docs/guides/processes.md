---
sidebar_position: 3
title: 執行流程與產生報表
---

# 執行流程與產生報表

透過 `/api/v1/processes` 端點，你可以執行 iDempiere 中的任何流程（Process）或產生報表（Report）。

---

## 查詢可用的流程清單

```bash
GET /api/v1/processes
```

```bash
curl -X GET "https://your-server/api/v1/processes" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

支援 `$filter` 篩選，例如只查詢名稱包含 "Import" 的流程：

```bash
GET /api/v1/processes?$filter=contains(Name,'Import')
```

---

## 查詢特定流程的資訊

```bash
GET /api/v1/processes/{process_value}
```

`{process_value}` 是流程的 **slug 值（小寫）**，例如 `translationimpexp`。

---

## 執行流程

```bash
POST /api/v1/processes/{process_value}
```

**範例：執行翻譯匯出流程**

```bash
curl -X POST "https://your-server/api/v1/processes/translationimpexp" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "ImportOrExport": "export",
    "AD_Language": "zh_TW",
    "IsOnlyCentralizedData": true
  }'
```

**回應包含：**

```json
{
  "AD_PInstance_ID": 1000001,
  "process": "translationimpexp",
  "summary": "Export completed",
  "isError": false,
  "logs": []
}
```

如果流程產生報表或匯出檔案，回應還會包含：

```json
{
  "reportFile": "base64編碼內容...",
  "reportFileName": "report.pdf",
  "reportFileLength": 12345
}
```

---

## 報表專用參數

執行報表時，可以在 Body 加入以下特殊參數：

| 參數 | 說明 | 可用值 |
|---|---|---|
| `report-type` | 報表格式 | `PDF`（預設）、`HTML`、`CSV`、`XLS` |
| `is-summary` | 是否只產生摘要 | `true` / `false` |
| `print-format-id` | 指定列印格式 ID | 數字 ID |

**範例：產生 Excel 格式報表**

```bash
curl -X POST "https://your-server/api/v1/processes/my-report" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "report-type": "XLS",
    "DateFrom": "2024-01-01",
    "DateTo": "2024-12-31"
  }'
```

---

## 上傳檔案給流程（FileName 參數）

當流程需要一個檔案作為輸入時，有兩種方式：

### 方式一：伺服器端路徑

```json
{
  "AD_ImportTemplate_ID": 1000000,
  "ImportMode": "I",
  "FileName": "/tmp/ImportProduct.csv"
}
```

> 注意：檔案必須存在於**伺服器**上，不是你的本機。

### 方式二：直接嵌入檔案內容（Base64）

```json
{
  "AD_ImportTemplate_ID": 1000000,
  "ImportMode": "I",
  "FileName": {
    "fileName": "ImportProduct.csv",
    "fileContent": "TmFtZQpUZXN0IFByb2R1Y3QgRnJvbSBBUEkK"
  }
}
```

`fileContent` 是檔案內容的 **Base64 編碼**。

---

## 在背景執行流程（非同步）

如果流程執行時間較長，可以改用背景工作（Job）模式，避免請求逾時：

```bash
POST /api/v1/processes/jobs/{process_value}
```

**額外參數：**

| 參數 | 說明 | 可用值 |
|---|---|---|
| `notification-type` | 完成後通知方式 | `E`（Email）、`N`（系統通知）、`B`（兩者） |

**查詢背景工作狀態：**

```bash
# 查詢所有執行中的工作
GET /api/v1/processes/jobs

# 查詢特定工作
GET /api/v1/processes/jobs/{ad_pinstance_id}
```
