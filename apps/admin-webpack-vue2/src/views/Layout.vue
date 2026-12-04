<template>
  <el-container class="layout">
    <el-aside width="210px" class="aside">
      <div class="logo">新致保单中台 · Vue2</div>
      <el-menu :default-active="$route.path" router background-color="#001529" text-color="#bfcbd9">
        <MenuTree :menus="auth.menus" />
      </el-menu>
    </el-aside>
    <el-container>
      <el-header class="header">
        <span>{{ auth.userInfo ? auth.userInfo.name : '未登录' }}</span>
        <el-button type="text" @click="switchRole('admin')">管理员</el-button>
        <el-button type="text" @click="switchRole('user')">普通用户</el-button>
        <el-button type="danger" size="mini" @click="doLogout">退出</el-button>
      </el-header>
      <el-main>
        <keep-alive><router-view /></keep-alive>
      </el-main>
    </el-container>
  </el-container>
</template>

<script>
import { auth, login, logout } from '../store/auth'
import MenuTree from '../components/MenuTree.vue'

export default {
  name: 'Layout',
  components: { MenuTree },
  data() {
    return { auth }
  },
  methods: {
    async switchRole(role) {
      await login(role)
      window.location.reload()
    },
    doLogout() {
      logout()
      this.$router.push('/login')
    }
  }
}
</script>
