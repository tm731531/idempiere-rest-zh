---
sidebar_position: 7
title: 自訂 API 欄位格式（REST Views）
---

# 自訂 API 欄位格式（REST Views）

iDempiere 的資料表欄位名稱通常是資料庫導向的命名（例如 `C_BPartner_ID`），不符合一般 JSON API 的習慣。**REST Views** 讓你可以定義一個抽象層，自訂欄位名稱、選擇要回傳的欄位，以及設定關聯資料的展開方式。

---

## REST Views 能做什麼？

- ✅ 選擇只回傳特定欄位（不暴露不必要的資料）
- ✅ 重新命名欄位（例如 `C_BPartner_ID` → `customerId`）
- ✅ 設定主從關聯的自動展開
- ✅ 讓前端開發者使用更友善的 JSON 結構

---

## 在 iDempiere 中設定 REST View

透過以下三個視窗設定：

### Rest_View（主視圖）
| 欄位 | 說明 |
|---|---|
| `Name` | 視圖名稱（用於 API 路徑） |
| `AD_Table_ID` | 對應的 iDempiere 資料表 |
| `WhereClause` | 選填，預設篩選條件 |

### Rest_ViewColumn（欄位對應）
| 欄位 | 說明 |
|---|---|
| `Name` | JSON 欄位名稱（自訂） |
| `AD_Column_ID` | 對應的資料庫欄位 |
| `REST_ReferenceView_ID` | 選填，展開關聯主檔 |

### Rest_ViewRelated（關聯設定）
| 欄位 | 說明 |
|---|---|
| `Name` | 關聯名稱 |
| `REST_RelatedRestView_ID` | 關聯的子視圖 |
| `IsRestAutoExpand` | 查詢單筆時是否自動展開 |

---

## API 使用方式

REST Views 的 API 與 Models 完全相同，只需把路徑中的 `models` 換成 `views`，資料表名稱換成視圖名稱：

| Models API | REST Views API |
|---|---|
| `GET /api/v1/models/{tableName}` | `GET /api/v1/views/{viewName}` |
| `GET /api/v1/models/{tableName}/{id}` | `GET /api/v1/views/{viewName}/{id}` |
| `POST /api/v1/models/{tableName}` | `POST /api/v1/views/{viewName}` |

**查詢所有已定義的 REST Views：**

```bash
curl -X GET "https://your-server/api/v1/views" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

**使用自訂視圖查詢資料：**

```bash
curl -X GET "https://your-server/api/v1/views/my-customer-view" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

回傳的 JSON 欄位名稱會是你在 `Rest_ViewColumn` 中定義的自訂名稱。
