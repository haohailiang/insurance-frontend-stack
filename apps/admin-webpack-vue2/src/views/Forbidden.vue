<template>
  <el-result icon="warning" title="403 无权限">
    <template slot="extra"><el-button type="primary" @click="$router.push('/')">返回首页</el-button></template>
  </el-result>
</template>
