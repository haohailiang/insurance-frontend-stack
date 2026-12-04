<template>
  <el-result icon="info" title="分组页面" sub-title="请从左侧菜单选择具体业务页面">
    <template #extra>
      <el-button type="primary" @click="router.push('/policy/list')">前往保单列表</el-button>
    </template>
  </el-result>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
</script>
