---
sidebar_position: 5
title: 上傳大型檔案
---

# 上傳大型檔案

當你需要上傳大型檔案（例如圖片、附件、封存檔）時，使用分塊上傳（Chunked Upload）機制，避免 Base64 編碼造成的記憶體問題。

---

## 上傳流程概覽

```
1. 建立上傳 Session  →  POST /api/v1/uploads
2. 分塊上傳檔案     →  PUT /api/v1/uploads/{uploadId}/chunks/{chunkOrder}
3. 查詢上傳狀態     →  GET /api/v1/uploads/{uploadId}
4. 取得已上傳的檔案  →  GET /api/v1/uploads/{uploadId}/file
```

---

## 步驟一：建立上傳 Session

```bash
curl -X POST "https://your-server/api/v1/uploads" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "fileName": "product-image.png",
    "contentType": "image/png",
    "fileSize": 204800,
    "chunkSize": 65536,
    "sha256": "abc123...",
    "uploadLocation": "IMAGE",
    "expiresInSeconds": 3600
  }'
```

**參數說明：**

| 參數 | 說明 |
|---|---|
| `fileName` | 檔案名稱 |
| `contentType` | MIME 類型，例如 `image/png`、`application/pdf` |
| `fileSize` | 檔案總大小（bytes） |
| `chunkSize` | 每個分塊的大小（bytes） |
| `sha256` | 檔案內容的 SHA-256 雜湊值 |
| `uploadLocation` | `ARCHIVE`、`ATTACHMENT` 或 `IMAGE` |
| `expiresInSeconds` | Session 有效時間（秒） |

**回應：**

```json
{
  "uploadId": "abc-123-xyz",
  "chunkSize": 65536,
  "expiresAt": "2024-01-01T12:00:00Z",
  "presignedURL": "..."
}
```

---

## 步驟二：分塊上傳

```bash
curl -X PUT "https://your-server/api/v1/uploads/{uploadId}/chunks/1" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "X-Total-Chunks: 4" \
  -H "X-Content-SHA256: chunk-hash-here" \
  --data-binary @chunk1.bin
```

| Header | 說明 |
|---|---|
| `X-Total-Chunks` | 總分塊數量 |
| `X-Content-SHA256` | 此分塊的 SHA-256 雜湊值 |

當 `isLastChunk: true` 時，代表上傳完成。

---

## 查詢上傳狀態

```bash
curl -X GET "https://your-server/api/v1/uploads/{uploadId}" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 取得已上傳的檔案

```bash
# 取得二進位檔案
GET /api/v1/uploads/{uploadId}/file

# 取得 Base64 JSON 格式
GET /api/v1/uploads/{uploadId}/file?asJson=true
```

---

## 取消上傳

```bash
curl -X DELETE "https://your-server/api/v1/uploads/{uploadId}" \
  -H "Authorization: Bearer YOUR_TOKEN"
```
