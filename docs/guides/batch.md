---
sidebar_position: 6
title: 一次執行多個請求（批次）
---

# 一次執行多個請求（批次）

使用批次端點，可以在一個 HTTP 請求中執行多個 API 操作，減少網路往返次數。

```bash
POST /api/v1/batch
```

---

## 交易模式

透過 `transaction` 參數控制是否使用單一資料庫交易：

| 值 | 行為 |
|---|---|
| `true`（預設） | 任何一個子請求失敗，全部回滾（Rollback） |
| `false` | 每個子請求獨立交易，失敗不影響其他請求 |

```bash
POST /api/v1/batch?transaction=false
```

---

## 請求格式

Body 是一個陣列，每個元素代表一個子請求：

| 欄位 | 說明 |
|---|---|
| `method` | HTTP 方法：`POST`、`PUT`、`DELETE` |
| `path` | 資源路徑，例如 `v1/models/c_order` |
| `body` | 請求內容（JSON） |

---

## 範例：同時建立訂單並確認

```bash
curl -X POST "https://your-server/api/v1/batch" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '[
    {
      "method": "POST",
      "path": "v1/models/c_order",
      "body": {
        "DocumentNo": "ORD-001",
        "C_BPartner_ID": 1000000
      }
    },
    {
      "method": "PUT",
      "path": "v1/models/c_order/1000012",
      "body": {
        "Description": "批次更新備註"
      }
    },
    {
      "method": "DELETE",
      "path": "v1/models/c_order/1000099"
    }
  ]'
```

---

## 回應格式

回應是一個陣列，每個元素對應一個子請求的結果，包含 HTTP 狀態碼與回應內容。

:::tip 使用 `transaction=false` 時
記得檢查每個子請求的狀態碼，因為部分請求可能失敗而其他成功。
:::
