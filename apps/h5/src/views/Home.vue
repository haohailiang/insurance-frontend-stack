<template>
  <div class="page">
    <div class="hero">
      <h2>保单服务</h2>
      <div>Vite3 + Vant4 · BFF 能力 H5 端实现</div>
    </div>
    <div class="card">
      <van-cell-group inset>
        <van-cell title="保单查询" is-link to="/policy/list" label="按保单号/投保人搜索" />
        <van-cell title="理赔报案" is-link to="/claim/report" label="选图 · 压缩 · 分片上传 · 断点续传" />
      </van-cell-group>
    </div>
    <div class="card">
      <div class="muted">工作台聚合数据</div>
      <van-cell title="保单总量" :value="summary.policy?.total" />
      <van-cell title="待处理理赔" :value="summary.claim?.pending" />
      <van-cell title="数据来源" :value="mockMode ? '本地 mock' : 'BFF 聚合'" />
    </div>
    <van-button block plain type="danger" @click="logout">退出登录</van-button>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { dashboardSummary } from '@portfolio/shared'
import { request } from '../api'

const summary = ref({})
const mockMode = ref(import.meta.env.VITE_USE_MOCK !== '0')
const router = useRouter()

onMounted(async () => {
  try {
    summary.value = await request('/dashboard')
  } catch {
    summary.value = await dashboardSummary()
  }
})

function logout() {
  localStorage.removeItem('xinzhi_h5_token')
  router.replace('/login')
}
</script>
