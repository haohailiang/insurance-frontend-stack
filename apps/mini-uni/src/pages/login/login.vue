<template>
  <view class="page">
    <view class="card">
      <view class="title">登录</view>
      <!-- #ifdef MP-WEIXIN -->
      <view class="muted">微信端：uni.login 获取 code 后换取会话</view>
      <!-- #endif -->
      <!-- #ifdef H5 -->
      <view class="muted">H5 端：使用体验账号换取会话</view>
      <!-- #endif -->
      <button class="primary" type="primary" :loading="loading" @click="doLogin">一键登录</button>
      <button class="primary" @click="exchange('demo')">体验账号</button>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { request, setToken } from '../../utils/api'

const loading = ref(false)

async function doLogin() {
  let code = 'h5-demo'
  // #ifdef MP-WEIXIN
  const result = await uni.login({ provider: 'weixin' })
  code = result[1]?.code || 'weixin-demo'
  // #endif
  await exchange(code)
}

async function exchange(code) {
  loading.value = true
  try {
    let data
    try {
      data = await request('/auth/login', { method: 'POST', data: { code } })
    } catch {
      data = { token: `mock.${code}.${Date.now()}` }
      setToken(data.token)
    }
    setToken(data.token)
    uni.showToast({ title: '登录成功' })
    uni.reLaunch({ url: '/pages/index/index' })
  } finally {
    loading.value = false
  }
}
</script>
