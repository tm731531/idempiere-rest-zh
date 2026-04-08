---
sidebar_position: 2
title: 快速開始
---

# 快速開始

幾個步驟讓你馬上開始使用 iDempiere REST API。

---

## 步驟一：安裝 REST 外掛

REST API 以外掛形式提供。安裝後，透過 OSGi 主控台確認外掛已啟用：

```
http://your-server/osgi/system/console/bundles
```

---

## 步驟二：取得 Token

所有 API 請求都需要在 Header 帶上 Bearer Token。先呼叫登入 API：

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

回應中的 `token` 欄位就是你的 Bearer Token。

> 詳細的登入流程請參考 [認證說明](./guides/authentication)。

---

## 步驟三：發出第一個請求

用剛才取得的 Token 查詢使用者清單：

```bash
curl -X GET https://your-server/api/v1/models/ad_user \
  -H "Authorization: Bearer YOUR_TOKEN"
```

收到 JSON 資料就代表成功了！🎉

---

## 使用 Postman

官方提供了 Postman Collection，內含所有範例請求：

1. 下載 [Postman Collection 與環境設定](https://github.com/bxservice/idempiere-rest)
2. 匯入後選擇 `local` 或 `demo` 環境
3. 執行 `Authentication` 請求取得 Token，之後所有請求都會自動帶入

---

## 遇到問題？

- 確認 iDempiere 伺服器日誌是否有錯誤訊息
- 確認帳號密碼正確
- 確認 REST 外掛已正確安裝
- 確認網路連線與防火牆設定
- 確認 URL 格式與 Port 正確
