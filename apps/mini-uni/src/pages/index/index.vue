<template>
  <view class="page">
    <view class="card">
      <image class="banner" :src="banner" mode="widthFix" />
      <view class="title">保单查询与理赔报案</view>
      <view class="muted">{{ token ? '已登录' : '未登录，请先登录' }}</view>
      <button class="primary" type="primary" @click="go('/pages/login/login')">登录</button>
      <button class="primary" @click="go('/pages/policy/list/list')">保单查询（分包）</button>
      <button class="primary" @click="go('/pages/claim/report/report')">理赔报案（分包）</button>
    </view>
    <view class="card muted">
      主包仅含首页与登录；保单、理赔按模块分包，首页预下载保单分包。
    </view>
  </view>
</template>

<script setup>
import { computed } from 'vue'
import { cdnImage } from '@portfolio/shared'
import { getToken } from '../../utils/api'

const token = computed(() => getToken())
const banner = cdnImage('https://cdn.example.com/banner-policy.png', 750)

function go(url) {
  uni.navigateTo({ url })
}
</script>

<style scoped>
.banner { width: 100%; border-radius: 12rpx; margin-bottom: 16rpx; }
</style>
