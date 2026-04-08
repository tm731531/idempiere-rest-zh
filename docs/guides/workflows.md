---
sidebar_position: 4
title: 審核與處理工作流程
---

# 審核與處理工作流程

透過 `/api/v1/workflow` 端點，你可以查詢待處理的工作流程節點，並執行核准、拒絕或轉派。

---

## 查詢我的待辦工作流程

```bash
GET /api/v1/workflow
```

回傳目前登入使用者所有**暫停中、尚未處理**的工作流程節點。

**回應欄位說明：**

| 欄位 | 說明 |
|---|---|
| `id` | 節點 ID |
| `model-name` | 關聯的資料表名稱 |
| `node-name` | 工作流程節點名稱 |
| `node-description` | 節點說明 |
| `priority` | 優先順序 |
| `summary` | 摘要 |
| `node-approval` | 是否為核准節點 |
| `record_id` | 關聯的記錄 ID |
| `created` | 建立時間 |

---

## 查詢指定使用者的待辦工作流程

```bash
GET /api/v1/workflow/{userId}
```

**範例：查詢使用者 ID 100 的待辦事項**

```bash
curl -X GET "https://your-server/api/v1/workflow/100" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 核准工作流程節點

```bash
PUT /api/v1/workflow/approve/{nodeId}
```

```bash
curl -X PUT "https://your-server/api/v1/workflow/approve/1000005" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "已審核，同意通過"
  }'
```

> `message` 為選填。

---

## 拒絕工作流程節點

```bash
PUT /api/v1/workflow/reject/{nodeId}
```

```bash
curl -X PUT "https://your-server/api/v1/workflow/reject/1000005" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "金額超出預算，請重新申請"
  }'
```

---

## 轉派給其他使用者

```bash
PUT /api/v1/workflow/forward/{nodeId}
```

```bash
curl -X PUT "https://your-server/api/v1/workflow/forward/1000005" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "userTo": "101",
    "message": "請由財務主管審核"
  }'
```

| 參數 | 必填 | 說明 |
|---|---|---|
| `userTo` | ✅ | 要轉派的目標使用者 ID |
| `message` | 選填 | 轉派說明 |
