---
sidebar_position: 2
title: 查詢、新增、修改、刪除資料
---

# 查詢、新增、修改、刪除資料（CRUD）

iDempiere REST API 遵循 **OData 標準**，讓你可以對任何 iDempiere 資料表進行完整的 CRUD 操作。

基本 URL 格式：`/api/v1/models/{tableName}`

---

## 查詢資料（GET）

### 取得清單

```bash
GET /api/v1/models/{tableName}
```

**範例：查詢所有訂單**

```bash
curl -X GET "https://your-server/api/v1/models/c_order" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 取得單筆記錄

```bash
GET /api/v1/models/{tableName}/{id}
```

```bash
curl -X GET "https://your-server/api/v1/models/c_order/1000012" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 篩選與排序

| 參數 | 說明 | 範例 |
|---|---|---|
| `$filter` | 篩選條件 | `$filter=DocStatus eq 'CO'` |
| `$orderby` | 排序 | `$orderby=Created desc` |
| `$top` | 取前 N 筆 | `$top=10` |
| `$skip` | 跳過前 N 筆（分頁用） | `$skip=20` |
| `$select` | 只回傳指定欄位 | `$select=DocumentNo,C_BPartner_ID` |
| `$expand` | 展開關聯資料 | `$expand=C_OrderLine` |

**範例：查詢已確認的訂單，只取前 10 筆**

```bash
curl -X GET "https://your-server/api/v1/models/c_order?\$filter=DocStatus eq 'CO'&\$top=10&\$orderby=Created desc" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 新增資料（POST）

```bash
POST /api/v1/models/{tableName}
```

```bash
curl -X POST "https://your-server/api/v1/models/c_order" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "DocumentNo": "ORD-2024-001",
    "C_BPartner_ID": 1000000,
    "AD_Org_ID": 11
  }'
```

---

## 修改資料（PUT）

```bash
PUT /api/v1/models/{tableName}/{id}
```

```bash
curl -X PUT "https://your-server/api/v1/models/c_order/1000012" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "Description": "更新備註"
  }'
```

---

## 刪除資料（DELETE）

```bash
DELETE /api/v1/models/{tableName}/{id}
```

```bash
curl -X DELETE "https://your-server/api/v1/models/c_order/1000012" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 執行單據動作（Document Action）

對單據執行過帳、確認、作廢等動作：

```bash
POST /api/v1/models/{tableName}/{id}
```

```bash
curl -X POST "https://your-server/api/v1/models/c_order/1000012" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "doc-action": "CO"
  }'
```

常用的 `doc-action` 值：

| 值 | 動作 |
|---|---|
| `CO` | 確認（Complete） |
| `VO` | 作廢（Void） |
| `RE` | 重新啟用（Re-activate） |
| `CL` | 關閉（Close） |
