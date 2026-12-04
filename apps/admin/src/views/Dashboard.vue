<template>
  <div>
    <el-row :gutter="16">
      <el-col :span="8">
        <el-card><div class="stat-title">保单总量</div><div class="stat-value">{{ summary.policy?.total }}</div></el-card>
      </el-col>
      <el-col :span="8">
        <el-card><div class="stat-title">生效保单</div><div class="stat-value">{{ summary.policy?.active }}</div></el-card>
      </el-col>
      <el-col :span="8">
        <el-card><div class="stat-title">待处理理赔</div><div class="stat-value">{{ summary.claim?.pending }}</div></el-card>
      </el-col>
    </el-row>
    <el-card class="mt">
      <h3>首屏真实指标</h3>
      <p>FCP（Performance API 实测）：{{ fcp.toFixed(1) }} ms</p>
      <p>包体积与构建耗时：见 <code>docs/metrics.md</code>（由 <code>pnpm measure</code> 生成）</p>
      <el-alert type="info" :closable="false" title="接口聚合来自 BFF；BFF 未启动时自动降级为本地 mock。" />
    </el-card>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { fetchDashboard } from '../api'

const summary = ref({})
const fcp = ref(0)

onMounted(async () => {
  summary.value = await fetchDashboard()
  fcp.value = performance.getEntriesByName('first-contentful-paint')[0]?.startTime || 0
})
</script>
