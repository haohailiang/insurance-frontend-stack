# insurance-frontend-stack（保险业务前端能力验证 · pnpm workspace monorepo）

[GitHub Pages 在线演示](https://haohailiang.github.io/insurance-frontend-stack/)

> 演示站点由 `.github/workflows/deploy-pages.yml` 在推送 `main` 分支时自动构建并部署（`apps/admin`）。

面向保险保单业务的前端能力展示仓库：三个中后台构建方案、两套小程序框架、一个 H5 端、一个低代码渲染器、两个 BFF 实现。所有项目共享同一份业务语义（保单、理赔、权限码），便于逐项对比。

## 一、整体架构

```mermaid
flowchart LR
  A[apps/admin<br/>Vue3 + Vite + Element Plus] --> BFF
  B[apps/admin-webpack-vue2<br/>Vue2 + Webpack5 + Element UI] --> BFF
  C[apps/admin-webpack-react<br/>React18 + Webpack5 + Ant Design] --> BFF
  D[apps/mini-uni<br/>uni-app Vue3] --> BFF
  E[apps/mini-taro<br/>Taro4 + React] --> BFF
  F[apps/h5<br/>Vue3 + Vite3 + Vant4] --> BFF
  L[packages/lowcode<br/>Schema 渲染 + 出码] --> A
  S[packages/shared<br/>类型/mock/错误码/上传工具] --> A & B & C & D & E & F & BFF
  BFF[server/bff-koa 或 server/bff-egg]
```

## 二、模块职责

| 包                         | 技术栈                          | 职责                                                                               |
| -------------------------- | ------------------------------- | ---------------------------------------------------------------------------------- |
| `apps/admin`               | Vue3 + Vite + Element Plus      | 主作品：工程化底座、动态权限、10 万行虚拟表格、ProTable/ProForm、Schema 渲染与出码 |
| `apps/admin-webpack-vue2`  | Vue2 + Webpack5 + Element UI    | Webpack 构建对照 + Vue2 组件库对照，实现同功能子集                                 |
| `apps/admin-webpack-react` | React18 + Webpack5 + Ant Design | Webpack 构建对照 + React 组件库对照，实现同功能子集                                |
| `apps/mini-uni`            | uni-app（Vue3）                 | 保单查询/理赔报案，分包预下载、条件编译、分片续传                                  |
| `apps/mini-taro`           | Taro4 + React                   | 同功能实现，用于框架差异对比                                                       |
| `apps/h5`                  | Vue3 + Vite3 + Vant4            | BFF 能力的 H5 端实现，含 dev mock 开关                                             |
| `packages/lowcode`         | Vue3 渲染函数                   | JSON Schema 渲染器（联动/校验/栅格）与 `.vue` 出码                                 |
| `packages/shared`          | ESM + CJS 双入口                | 菜单树、权限码、mock 数据、统一响应、上传分片/断点续传工具                         |
| `server/bff-koa`           | Koa2 + JWT                      | 洋葱模型中间件、统一响应、接口聚合、错误码                                         |
| `server/bff-egg`           | Egg4 + JWT                      | 约定式分层（middleware/controller/service），同等响应契约                          |

## 三、快速开始

```bash
pnpm install                       # 安装 10 个包的依赖
pnpm dev:admin                     # 主中后台 http://localhost:5173
pnpm --filter admin-webpack-vue2 dev   # http://localhost:3002
pnpm --filter admin-webpack-react dev  # http://localhost:3003
pnpm --filter mini-uni dev:h5      # uni-app H5 http://localhost:5175
pnpm --filter mini-uni dev:mp-weixin   # 微信开发者工具打开 dist/dev/mp-weixin
pnpm --filter mini-taro dev:h5     # Taro H5 http://localhost:10086/
pnpm dev:h5                        # Vite3 + Vant4 H5 http://localhost:5174，内置 mock
pnpm dev:bff-koa                   # http://localhost:3001
pnpm dev:bff-egg                   # http://localhost:3002（与 vue2 admin 端口冲突时改 PORT）
pnpm lint                          # ESLint 全仓库
pnpm measure                       # 全量构建 + 真实指标写入 docs/metrics.*
```

> 前端 H5 开发端口已固定：`admin` 5173、`apps/h5` 5174、`mini-uni` 5175，均开启 `strictPort`，端口被占用时会直接报错。
>
> `apps/h5` 默认 `VITE_USE_MOCK=1`，无需后端即可演示；设为 `0` 时走代理到 Koa BFF。

## 四、作品与 JD 对应关系

| JD                | 交付位置                                                                          |
| ----------------- | --------------------------------------------------------------------------------- |
| 1 工程化/构建优化 | `apps/admin/vite.config.js`、两个 Webpack 配置、`docs/build-compare.md`           |
| 2 动态权限        | `apps/admin/src/router`、`src/directives/permission.js`、`packages/shared` 菜单树 |
| 3 性能/大数据     | `apps/admin/src/components/ProTable.vue`、`docs/metrics.md`                       |
| 4 小程序          | `apps/mini-uni`、`apps/mini-taro`、`docs/uni-vs-taro.md`                          |
| 5 低代码          | `packages/lowcode`                                                                |
| 6 组件封装/BFF    | `ProTable`/`ProForm`、`server/bff-koa`、`server/bff-egg`                          |

## 五、项目截图（占位，待补充）

> 以下为截图占位记录，后续补充实际图片到 `docs/screenshots/` 并取消注释即可展示。

| 项目                       | 截图占位路径                               | 内容                      | 状态   |
| -------------------------- | ------------------------------------------ | ------------------------- | ------ |
| `apps/admin`               | `docs/screenshots/admin-dashboard.png`     | 工作台与真实指标          | 待补充 |
| `apps/admin`               | `docs/screenshots/admin-policy-list.png`   | 10 万行虚拟表格           | 待补充 |
| `apps/admin`               | `docs/screenshots/admin-lowcode.png`       | Schema 渲染与出码         | 待补充 |
| `apps/admin-webpack-vue2`  | `docs/screenshots/admin-webpack-vue2.png`  | Vue2 + Webpack5 对照页    | 待补充 |
| `apps/admin-webpack-react` | `docs/screenshots/admin-webpack-react.png` | React18 + Webpack5 对照页 | 待补充 |
| `apps/mini-uni`            | `docs/screenshots/mini-uni.png`            | 小程序首页与分包入口      | 待补充 |
| `apps/mini-taro`           | `docs/screenshots/mini-taro.png`           | Taro 同功能页面           | 待补充 |
| `apps/h5`                  | `docs/screenshots/h5-claim.png`            | Vant4 理赔报案与上传进度  | 待补充 |

<!--
![admin 工作台](docs/screenshots/admin-dashboard.png)
![admin 保单列表](docs/screenshots/admin-policy-list.png)
![admin 低代码](docs/screenshots/admin-lowcode.png)
-->

## 六、对比与指标文档

- `docs/metrics.md`：首屏、包体积、构建耗时的实测记录
- `docs/build-compare.md`：Vite 与两个 Webpack5 项目的构建对比
- `docs/component-lib-compare.md`：Element Plus / Element UI / Ant Design / Vant4 对照
- `docs/uni-vs-taro.md`：uni-app 与 Taro 的编译、运行时、生态差异
- `docs/koa-vs-egg.md`：Koa 与 Egg 的中间件模型与工程化取舍
- `docs/h5-bff-integration.md`：H5 端对 BFF 能力的消费说明
- `docs/verification.md`：逐项验收清单

## 七、工程规范

ESLint（Vue2/Vue3/React 分环境规则）+ Prettier 统一格式；husky 在 `pre-commit` 运行 lint-staged，在 `commit-msg` 运行 commitlint（Conventional Commits）。根目录 `pnpm lint` 可全量检查。
