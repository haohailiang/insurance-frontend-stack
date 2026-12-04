# Koa 与 Egg BFF 对比

两个 BFF 提供**完全相同的接口与响应契约**：

```json
{ "code": 0, "message": "ok", "data": {}, "traceId": "..." }
```

统一错误码：`0` 成功、`40101` 未登录、`40301` 无权限、`40001` 参数错误、`50000` 服务异常、`50001` 上传异常。

| 维度 | `server/bff-koa` | `server/bff-egg` |
| --- | --- | --- |
| 中间件模型 | 自写 `compose()` 显式串联 requestId → logger → error → response → jwt → router | 约定式 `app/middleware`，由 `config.middleware` 数组声明顺序 |
| 目录约定 | 自由组织 `src/middleware.js` + `src/routes.js` | `app/controller`、`app/service`、`app/middleware`、`config` |
| 聚合实现 | 路由中 `Promise.all` 调 `dashboardSummary()` | `app/service/aggregate.js` 中聚合，controller 只做转发 |
| JWT | `jsonwebtoken` + 自写认证中间件 | `jsonwebtoken` + Egg 中间件工厂 `(options, app)` |
| 扩展性 | 轻量、代码量少、适合小型聚合层 | 约定强、分层清晰、适合多人协作与长期维护 |
| 启动 | `pnpm dev:bff-koa`（3001） | `pnpm dev:bff-egg`（3002） |

## 接口清单

`GET /api/health`、`POST /api/auth/login`、`GET /api/auth/menus`、`GET /api/auth/permissions`、`GET /api/dashboard`、`GET /api/policies`、`POST /api/claim/upload/init`、`POST /api/claim/upload/chunk`、`POST /api/claim/report`。

验证示例：

```bash
curl http://localhost:3001/api/health                                   # 白名单，返回 code=0
curl http://localhost:3001/api/policies                                 # 无 token，40101
TOKEN=$(curl -s -X POST http://localhost:3001/api/auth/login -H "Content-Type: application/json" -d '{"code":"admin"}' | node -pe "JSON.parse(require('fs').readFileSync(0,'utf8')).data.token")
curl -H "Authorization: Bearer $TOKEN" http://localhost:3001/api/dashboard
```
