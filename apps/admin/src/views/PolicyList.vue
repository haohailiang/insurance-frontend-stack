<template>
  <div>
    <ProTable :columns="columns" :rows="rows" :loading="loading">
      <template #filter>
        <el-input v-model="keyword" placeholder="搜索保单号 / 投保人 / 产品" clearable style="width: 320px" @keyup.enter="query" />
        <el-button type="primary" @click="query">查询</el-button>
        <el-button v-permission="'policy:export'" @click="exportCsv">导出</el-button>
        <el-button v-permission="'policy:delete'" type="danger" plain @click="removeDemo">删除</el-button>
      </template>
    </ProTable>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { fetchPolicies } from '../api'
import ProTable from '../components/ProTable.vue'

const columns = [
  { prop: 'policyNo', label: '保单号', width: 180 },
  { prop: 'holder', label: '投保人', width: 140 },
  { prop: 'product', label: '产品', width: 220 },
  { prop: 'premium', label: '保费(元)', width: 140 },
  { prop: 'status', label: '状态', width: 120 },
  { prop: 'effectiveDate', label: '生效日期', width: 160 }
]
const keyword = ref('')
const rows = ref([])
const loading = ref(false)
let controller = null

async function query() {
  controller?.abort()
  controller = new AbortController()
  const signal = controller.signal
  loading.value = true
  try {
    await new Promise((resolve) => setTimeout(resolve, 260))
    rows.value = await fetchPolicies({ keyword: keyword.value, signal })
  } catch (error) {
    if (error.name !== 'AbortError') ElMessage.error(error.message)
  } finally {
    if (!signal.aborted) loading.value = false
  }
}

function exportCsv() {
  ElMessage.success('演示环境：导出操作已触发')
}

function removeDemo() {
  ElMessage.warning('演示环境：删除操作已拦截')
}

onMounted(query)
</script>
