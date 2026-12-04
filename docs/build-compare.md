# Vite 与 Webpack5 构建对比

## 对比对象

| 项目 | 构建工具 | 框架 | 组件库 |
| --- | --- | --- | --- |
| `apps/admin` | Vite 5 | Vue3 | Element Plus |
| `apps/admin-webpack-vue2` | Webpack 5 | Vue2 | Element UI |
| `apps/admin-webpack-react` | Webpack 5 | React18 | Ant Design 5 |
| `apps/h5` | Vite 3 | Vue3 | Vant 4 |

> 注意干扰变量：Vite 组与 Webpack 组的框架版本不同，构建耗时差异不能全部归因于构建工具。项目中刻意保留 Vite3（`apps/h5`）与 Vite5（`apps/admin`）以展示版本升级影响。

## 关键配置对照

| 能力 | Vite（admin） | Webpack5（两个对照项目） |
| --- | --- | --- |
| 拆包 | `build.rollupOptions.output.manualChunks` 按 vue / element-plus / vendor 拆分 | `optimization.splitChunks.cacheGroups` 按框架与 UI 库拆分 |
| CDN 外链 | 自定义 `transformIndexHtml` 插件按 `VITE_USE_CDN` 注入；rollup `external` + `globals` | `externals` + `HtmlWebpackPlugin.templateContent` 注入 |
| gzip/brotli | 自研 `closeBundle` 插件，用 `zlib` 生成 `.gz`/`.br` | `compression-webpack-plugin` 两个实例 |
| 按需引入 | `unplugin-vue-components` + `ElementPlusResolver` / `VantResolver` | Vue2 可切换 `babel-plugin-component`；Ant Design 5 依赖 tree-shaking |
| 开发代理 | `server.proxy` | `devServer.proxy` |
| HMR | ESM 原生按需编译 | `HotModuleReplacementPlugin` + `devServer.hot` |

## 选型结论（用于答辩表述）

1. 开发体验：Vite 冷启动无需预打包整个依赖图，HMR 响应更快；Webpack5 在超大存量工程中的 loader/plugin 生态更完整。
2. 产物控制：Webpack5 的 `splitChunks` 与 persistent cache 对复杂拆包策略更可控；Vite 配置更短，Rollup 输出更规整。
3. 迁移成本：Vue2 项目无法直接享受 Vite 的 Vue3 插件生态，因此保留 Webpack5 作为存量方案；React 项目使用 Webpack5 展示跨框架同构建配置的可复制性。
4. 数据支撑：具体耗时与体积见 `metrics.md`，讨论时以实测数据为准，避免空泛结论。
