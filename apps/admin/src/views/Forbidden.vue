<template>
  <el-result icon="warning" title="403 无权限" sub-title="当前角色无权访问该页面或操作">
    <template #extra><el-button type="primary" @click="router.push('/')">返回首页</el-button></template>
  </el-result>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
</script>
