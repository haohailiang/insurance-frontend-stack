<template>
  <el-container class="layout">
    <el-aside width="220px" class="aside">
      <div class="logo">新致保单中台</div>
      <el-menu
        :default-active="route.path"
        router
        background-color="#001529"
        text-color="#bfcbd9"
        active-text-color="#409eff"
      >
        <MenuTree :menus="auth.menus" />
      </el-menu>
    </el-aside>
    <el-container>
      <el-header class="header">
        <span class="user">{{ auth.userInfo?.name || '未登录' }}</span>
        <el-button link type="primary" @click="switchRole('admin')">切换管理员</el-button>
        <el-button link type="primary" @click="switchRole('user')">切换普通用户</el-button>
        <el-button type="danger" size="small" @click="doLogout">退出</el-button>
      </el-header>
      <el-main class="main">
        <router-view v-slot="{ Component }">
          <keep-alive :max="10">
            <component :is="Component" :key="route.path" />
          </keep-alive>
        </router-view>
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router'
import { auth, login, logout } from '../store/auth'
import MenuTree from '../components/MenuTree.vue'

const route = useRoute()
const router = useRouter()

async function switchRole(role) {
  await login(role)
  window.location.reload()
}

function doLogout() {
  logout()
  router.push('/login')
}
</script>
