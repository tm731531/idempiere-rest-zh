---
sidebar_position: 1
title: 登入並取得 Token
---

# 登入並取得 Token

所有 API 請求都需要在 `Authorization` Header 帶上 **Bearer Token**。

:::info 重要
只有 **Role Type** 設為 `WebService` 或留空的角色才能登入。  
預設的 `System` 角色不允許登入，建議建立一個專用的 WebService 角色。
:::

---

## 方式一：一步登入（推薦）

如果你已經知道所有 Session 參數（使用者、公司、角色、組織、倉庫、語言），直接一次帶入：

```bash
curl -X POST https://your-server/api/v1/auth/tokens \
  -H "Content-Type: application/json" \
  -d '{
    "userName": "GardenAdmin",
    "password": "GardenAdmin",
    "parameters": {
      "clientId": 11,
      "roleId": 2000001,
      "organizationId": 11,
      "warehouseId": 103,
      "language": "zh_TW"
    }
  }'
```

**回應範例：**

```json
{
  "userId": 1000001,
  "token": "eyJraWQiOiJpZ...",
  "refresh_token": "eyJraWQiOiJpZ..."
}
```

---

## 方式二：分步登入（仿 UI 流程）

適合不確定角色或組織 ID 的情況。

### 第一步：取得可用的公司清單

```bash
curl -X POST https://your-server/api/v1/auth/tokens \
  -H "Content-Type: application/json" \
  -d '{
    "userName": "your-username",
    "password": "your-password"
  }'
```

回應會包含 `clients`（可用公司清單）與初步的 `token`。

### 第二步：選擇角色與組織，取得完整 Token

用第一步的 Token，再次呼叫並帶入選擇的參數：

```bash
curl -X POST https://your-server/api/v1/auth/tokens \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer STEP1_TOKEN" \
  -d '{
    "parameters": {
      "clientId": 11,
      "roleId": 2000001,
      "organizationId": 11,
      "warehouseId": 103,
      "language": "zh_TW"
    }
  }'
```

---

## 如何使用 Token

取得 Token 後，在每個請求的 Header 加上：

```
Authorization: Bearer YOUR_TOKEN
```

---

## Token 更新

Token 過期後，使用 `refresh_token` 取得新的 Token，不需要重新輸入帳號密碼：

```bash
curl -X POST https://your-server/api/v1/auth/tokens \
  -H "Content-Type: application/json" \
  -d '{
    "refresh_token": "YOUR_REFRESH_TOKEN"
  }'
```
