# uni-app 与 Taro 差异对比

两个项目实现完全相同的业务：登录换 token、首页/登录主包、保单与理赔分包、长列表回收、图片 CDN 裁剪、条件编译、分片上传与断点续传。

| 维度        | uni-app（`apps/mini-uni`）                                       | Taro 4（`apps/mini-taro`）                      |
| ----------- | ---------------------------------------------------------------- | ----------------------------------------------- |
| 编译方式    | 基于 Vue 编译器 + `@dcloudio/vite-plugin-uni`，Vite 驱动多端编译 | 基于 AST 转换的 `@tarojs/cli` + webpack5-runner |
| 运行时      | uni-app 自有跨端运行时，`uni.*` API 统一封装                     | `@tarojs/runtime` 适配，`Taro.*` API 统一封装   |
| 视图语法    | Vue SFC + `<view>` 等跨端标签                                    | React JSX + `@tarojs/components`                |
| 条件编译    | `<!-- #ifdef MP-WEIXIN -->` / `// #ifdef H5`                     | `process.env.TARO_ENV === 'weapp'`              |
| 分包/预下载 | `src/pages.json` 的 `subPackages` + `preloadRule`                | `src/app.config.js` 的同名字段                  |
| 生态        | DCloud 插件市场、uni_modules                                     | npm 生态、React 组件复用                        |
| 团队适配    | Vue 技术栈团队上手快                                             | React 技术栈团队上手快                          |
| 状态 diff   | `diffSetData` 计算补丁后赋值，仅更新变化字段                     | `useState` + `diffSetData` 控制更新粒度         |
| 上传实现    | `uni.compressImage` + `sliceFile` + storage 记录分片             | `Taro.compressImage` + 同共享工具               |

## 验收路径

- 本地开发：`pnpm --filter mini-uni dev:h5`（http://localhost:5175）、`pnpm --filter mini-taro dev:h5`（http://localhost:10086/）
- `pnpm --filter mini-uni build:h5`、`pnpm --filter mini-uni build:mp-weixin`
- `pnpm --filter mini-taro build:h5`、`pnpm --filter mini-taro build:weapp`
- 微信小程序源码产物需用微信开发者工具打开对应 `dist` 目录；本仓库已验证 H5 端构建。
