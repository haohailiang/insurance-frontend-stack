<template>
  <view class="page">
    <view class="card">
      <view class="title">保单详情</view>
      <view class="row"><text>保单号</text><text>{{ policyNo }}</text></view>
      <view class="row"><text>状态</text><text>生效中</text></view>
      <view class="row"><text>保障责任</text><text>重疾 / 医疗 / 意外</text></view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'

const policyNo = ref('')

onLoad((options) => {
  policyNo.value = options?.policyNo || 'P202600000001'
})
</script>
