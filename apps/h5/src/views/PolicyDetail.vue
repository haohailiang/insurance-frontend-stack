<template>
  <div class="page">
    <div class="hero">
      <h2>保单详情</h2>
      <div>{{ policyNo }}</div>
    </div>
    <div class="card">
      <van-cell title="险种" value="康健重疾险" />
      <van-cell title="状态" value="生效中" />
      <van-cell title="保费" value="3,680 元/年" />
      <van-cell title="生效日期" value="2026-01-01" />
    </div>
    <van-button block type="primary" to="/claim/report">发起理赔报案</van-button>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
const policyNo = useRoute().params.policyNo
</script>
