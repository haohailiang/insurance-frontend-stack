# H5 端对 BFF 能力的实现说明

`apps/h5` 使用 Vue3 + Vite3 + Vant4，把原本由后端提供的业务能力在 H5 端完整消费一遍。

| 能力 | H5 实现 | 对应 BFF 接口 |
| --- | --- | --- |
| 登录凭证换会话 | `src/views/Login.vue` 提交凭证 → token 落 localStorage | `POST /api/auth/login` |
| 保单查询 | `src/views/PolicyList.vue`，搜索、列表、详情 | `GET /api/policies` |
| 工作台聚合 | `src/views/Home.vue` 展示保单/理赔聚合数据 | `GET /api/dashboard` |
| 统一错误码 | `src/api/index.js` 判断 `code !== 0` 并提示 | 全部接口 |
| 理赔上传 | `src/utils/upload.js`：选图 → canvas 压缩 → 2MB 分片 → localStorage 记录已传分片 | `POST /api/claim/upload/chunk` |
| 理赔提交 | `src/views/ClaimReport.vue` | `POST /api/claim/report` |

## Mock 开关

- `VITE_USE_MOCK=1`（默认）：Vite 中间件直接返回与 BFF 同构的响应，便于离线演示。
- `VITE_USE_MOCK=0`：关闭 mock，开发代理转发到 `http://localhost:3001` 的 Koa BFF。

两种模式下 UI 代码完全一致，仅数据源不同。
