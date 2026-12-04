<template>
  <el-card>
    <template #header>{{ route.meta.title }}</template>
    <ProTable :columns="columns" :rows="rows">
      <template #filter>
        <el-button v-permission="'system:user'" type="primary">新增用户</el-button>
        <el-button v-permission="'system:role'">角色配置</el-button>
      </template>
    </ProTable>
  </el-card>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { createPolicyRows } from '@portfolio/shared'
import ProTable from '../components/ProTable.vue'

const route = useRoute()
const rows = createPolicyRows(50)
const columns = [
  { prop: 'policyNo', label: '编号', width: 200 },
  { prop: 'holder', label: '名称', width: 160 },
  { prop: 'status', label: '状态', width: 160 }
]
</script>
