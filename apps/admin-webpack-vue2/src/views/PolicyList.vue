<template>
  <el-card>
    <div slot="header">保单列表 · 10 万行虚拟滚动</div>
    <ProTable :columns="columns" :rows="rows" :loading="loading">
      <template slot="filter">
        <el-input v-model="keyword" placeholder="搜索保单号" style="width: 260px" @keyup.enter.native="query" />
        <el-button type="primary" @click="query">查询</el-button>
        <el-button v-permission="'policy:export'">导出</el-button>
      </template>
    </ProTable>
  </el-card>
</template>

<script>
import { fetchPolicies } from '../api'
import ProTable from '../components/ProTable.vue'

export default {
  components: { ProTable },
  data() {
    return {
      keyword: '',
      rows: [],
      loading: false,
      columns: [
        { prop: 'policyNo', label: '保单号', width: 180 },
        { prop: 'holder', label: '投保人', width: 140 },
        { prop: 'product', label: '产品', width: 220 },
        { prop: 'premium', label: '保费', width: 140 },
        { prop: 'status', label: '状态', width: 120 },
        { prop: 'effectiveDate', label: '生效日期', width: 160 }
      ]
    }
  },
  created() {
    this.query()
  },
  methods: {
    async query() {
      const snapshot = this.keyword
      this.loading = true
      const rows = await fetchPolicies(snapshot)
      if (snapshot === this.keyword) this.rows = rows
      this.loading = false
    }
  }
}
</script>
