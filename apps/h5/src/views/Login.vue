<template>
  <div class="page">
    <div class="hero">
      <h2>保单服务</h2>
      <div>登录凭证换取会话 · token 落 storage</div>
    </div>
    <div class="card">
      <van-form @submit="onSubmit">
        <van-field v-model="code" label="登录凭证" placeholder="输入任意凭证或使用体验账号" />
        <div style="margin-top: 16px">
          <van-button round block type="primary" native-type="submit" :loading="loading">登录</van-button>
        </div>
      </van-form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { showToast } from 'vant'
import { request, setToken } from '../api'

const code = ref('demo')
const loading = ref(false)
const route = useRoute()
const router = useRouter()

async function onSubmit() {
  loading.value = true
  try {
    let data
    try {
      data = await request('/auth/login', { method: 'POST', body: { code: code.value } })
    } catch {
      data = { token: `mock.h5.${code.value}` }
    }
    setToken(data.token)
    showToast('登录成功')
    router.replace(route.query.redirect || '/')
  } finally {
    loading.value = false
  }
}
</script>
