# 验收清单

## 工程底座

- [x] pnpm workspace 覆盖 10 个包，`pnpm install` 可完成
- [x] ESLint + Prettier + husky + lint-staged + commitlint 配置齐全
- [x] README 含架构图、职责划分、启动命令、JD 映射

## 作品 A

- [x] Vite 拆包、CDN 外链开关、gzip/brotli、按需引入、代理
- [x] 菜单树 → 递归路由 → `addRoute` 动态注册 → `v-permission` 指令 → 刷新兜底
- [x] 10 万行虚拟滚动 + keep-alive 位置恢复 + AbortController 竞态取消 + 骨架屏
- [x] ProTable / ProForm 配置化
- [x] Webpack5 对照项目两个，与 Vite 版本并存

## 作品 B

- [x] uni-app / Taro 双实现，主包仅首页与登录，业务分包 + 预下载
- [x] 登录凭证换 token 落 storage
- [x] diff setData、长列表回收、图片 CDN 裁剪、条件编译
- [x] 选图 → 压缩 → 分片 → 断点续传
- [x] Vite3 + Vant4 的 H5 端实现，BFF 消费闭环 + mock 开关

## 作品 C

- [x] Schema 渲染器：type/field/label/rules/linkage/grid
- [x] `.vue` 出码 + 一键复制
- [x] Koa / Egg 双 BFF：洋葱模型、统一响应、JWT、聚合、错误码

## 构建验证

执行 `pnpm -r build` 与 `pnpm measure`，结果见 `docs/metrics.md`。

### 本机实测记录（2026-12-04）

- `pnpm lint`：0 error / 0 warning
- `pnpm -r build`：10 个可构建包全部成功（仅体积提示类 warning）
- `pnpm measure`：全量构建 15.25 s，Node v26.13.0 / pnpm 9.15.4 / win32-x64
- gzip 产物体积：admin 394.3 KB、admin-webpack-vue2 293.5 KB、admin-webpack-react 298.5 KB、h5 118.2 KB
- Koa BFF 冒烟：health `code=0`、login `code=0`、带 token 的 dashboard `code=0`、无 token 请求返回 HTTP 401
- Egg BFF：CJS 共享入口与 trace/response 洋葱中间件验证通过，响应结构与 Koa 一致
- 小程序：uni-app 与 Taro 的 H5 构建均通过；微信小程序产物需在微信开发者工具中人工验收
