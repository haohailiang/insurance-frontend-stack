<template>
  <div class="login">
    <el-card class="card">
      <h2>Vue2 + Webpack5 对照版</h2>
      <p>与 Vite 主站共用权限模型与业务数据</p>
      <el-button type="primary" @click="enter('admin')">管理员登录</el-button>
      <el-button @click="enter('user')">普通用户登录</el-button>
    </el-card>
  </div>
</template>

<script>
import { login } from '../store/auth'
export default {
  methods: {
    async enter(role) {
      await login(role)
      this.$router.replace(this.$route.query.redirect || '/dashboard')
    }
  }
}
</script>
