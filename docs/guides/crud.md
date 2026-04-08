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

## 關於記錄 ID

大多數資料表使用數字 ID（例如 `1000012`）作為主鍵，但有些**關聯表**（兩張表的中間表）本身沒有數字 ID，只有 UUID。這類資料表在查詢單筆或操作時，需要改用 UUID：

```bash
# 一般資料表：用數字 ID
GET /api/v1/models/c_order/1000012

# 關聯表：用 UUID
GET /api/v1/models/ad_user_roles/a1b2c3d4-e5f6-7890-abcd-ef1234567890
```

:::tip 如何取得 UUID？
查詢清單時，回應的每筆記錄都會包含 `uid` 欄位，這就是該筆記錄的 UUID。
:::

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

:::info 這不只是改欄位
`doc-action` 會觸發 iDempiere 完整的單據處理流程（等同於在 UI 按下按鈕），包括業務邏輯、會計分錄、庫存異動等。

如果該單據類型有設定 **Workflow 審核流程**，呼叫後單據狀態會先變成 `IP`（In Progress）並等待審核，**不會直接完成**。審核通過後才會變成 `CO`。
:::

常用的 `doc-action` 值：

| 值 | 動作 |
|---|---|
| `CO` | 確認（Complete） |
| `VO` | 作廢（Void） |
| `RE` | 重新啟用（Re-activate） |
| `CL` | 關閉（Close） |
