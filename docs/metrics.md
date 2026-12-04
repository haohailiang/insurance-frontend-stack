# 真实性能指标

> 数值由根目录 `pnpm measure` 实测生成，写入 `docs/metrics.json` 并追加到本文件；不填写估算值。

## 指标定义与采集方式

| 指标 | 采集方式 | 记录位置 |
| --- | --- | --- |
| 首屏 | 浏览器 Performance API `first-contentful-paint`，在 `apps/admin/src/views/Dashboard.vue` 中读取并展示 | 运行时页面 |
| 包体积 | `dist` 下 `.js`/`.css` 原始大小与 gzip 大小（zlib level 9） | 本文件底部自动生成表格 |
| 构建耗时 | `pnpm -r build` 全量构建墙钟时间 | 本文件底部自动生成 |

## 测试环境

记录 Node、pnpm、操作系统由 `scripts/measure.mjs` 自动写入。本机环境为 Node 26.13.0 / pnpm 9.15.4 / Windows x64。

## 实测记录（由 `pnpm measure` 生成）

- 时间：2026-12-04T15:32:51.511Z
- 环境：Node v26.13.0 / pnpm 9.15.4 / win32-x64
- 全量构建耗时：15.25 s

| 项目 | 产物文件数 | 原始体积(KB) | gzip 后(KB) |
| --- | ---: | ---: | ---: |
| admin | 16 | 1397.7 | 394.3 |
| admin-webpack-vue2 | 12 | 1172.6 | 293.5 |
| admin-webpack-react | 5 | 957 | 298.5 |
| h5 | 10 | 363.7 | 118.2 |
