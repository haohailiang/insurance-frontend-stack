<template>
  <el-card>
    <div slot="header">{{ $route.meta.title }}</div>
    <ProTable :columns="columns" :rows="rows">
      <template slot="filter">
        <el-button v-permission="'system:user'" type="primary">新增用户</el-button>
      </template>
    </ProTable>
  </el-card>
</template>

<script>
import { createPolicyRows } from '@portfolio/shared'
import ProTable from '../components/ProTable.vue'
export default {
  components: { ProTable },
  data() {
    return {
      rows: createPolicyRows(50),
      columns: [
        { prop: 'policyNo', label: '编号', width: 200 },
        { prop: 'holder', label: '名称', width: 160 },
        { prop: 'status', label: '状态', width: 160 }
      ]
    }
  }
}
</script>
