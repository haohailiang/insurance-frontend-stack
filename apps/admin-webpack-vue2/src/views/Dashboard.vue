<template>
  <el-card>
    <div slot="header">工作台（Webpack 对照版）</div>
    <el-row :gutter="16">
      <el-col :span="8"><el-card>构建工具：Webpack 5</el-card></el-col>
      <el-col :span="8"><el-card>框架：Vue 2.7</el-card></el-col>
      <el-col :span="8"><el-card>组件库：Element UI</el-card></el-col>
    </el-row>
    <el-alert style="margin-top: 16px" type="info" :closable="false" title="具体构建数据见 docs/build-compare.md" />
  </el-card>
</template>
