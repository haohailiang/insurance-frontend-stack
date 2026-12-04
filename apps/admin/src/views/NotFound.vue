<template>
  <el-result icon="error" title="404 页面不存在" sub-title="请检查地址或从左侧菜单重新进入">
    <template #extra><el-button type="primary" @click="router.push('/')">返回首页</el-button></template>
  </el-result>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
</script>
