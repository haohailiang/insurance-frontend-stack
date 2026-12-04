<template>
  <div class="login-page">
    <el-card class="login-card">
      <h2>保单管理中台</h2>
      <p class="sub">选择角色体验动态菜单、路由与按钮权限</p>
      <el-button type="primary" class="full" @click="enter('admin')">管理员登录</el-button>
      <el-button class="full" @click="enter('user')">普通用户登录</el-button>
    </el-card>
  </div>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router'
import { login } from '../store/auth'

const route = useRoute()
const router = useRouter()

async function enter(role) {
  await login(role)
  router.replace(route.query.redirect || '/dashboard')
}
</script>
