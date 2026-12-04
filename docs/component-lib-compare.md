# 组件库二次封装对比

四个项目分别使用四种组件库，并以同一业务语义（保单列表、理赔表单）做封装对照。

| 封装 | 项目 | 输入 | 输出 |
| --- | --- | --- | --- |
| `ProTable` | admin（Element Plus） | `columns` | 查询区 + 10 万行虚拟滚动 + 骨架屏 + 分页占位 |
| `ProTable` | admin-webpack-vue2（Element UI） | `columns` | 同功能 Vue2 版本 |
| `ProTable` | admin-webpack-react（Ant Design） | `columns` | 同功能 React 版本，keep-alive 用 sessionStorage 恢复滚动位置 |
| `ProForm` | admin（Element Plus） | `schema` | 由 `@portfolio/lowcode` 渲染，联动/校验/栅格 |
| `ProForm` | admin-webpack-react（Ant Design） | `schema` | `Form.useWatch` 实现联动 |
| Vant 表单 | h5 | 页面内声明 | van-form / van-field / van-uploader 组合 |

## 为什么二次封装

- 统一列配置与校验规则的数据结构，业务页面只声明数据而非模板。
- 将虚拟滚动、竞态取消、骨架屏等横切逻辑内聚到组件内部，避免每个页面重复实现。
- 同一 schema 可跨 Element Plus、Ant Design、Vant 三套组件库渲染，降低组件库迁移成本。
