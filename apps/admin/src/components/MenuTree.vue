<template>
  <template v-for="menu in menus" :key="menu.id">
    <el-sub-menu v-if="menu.children && menu.children.length" :index="menu.path">
      <template #title>
        <span>{{ menu.title }}</span>
      </template>
      <MenuTree :menus="menu.children" />
    </el-sub-menu>
    <el-menu-item v-else :index="menu.path">
      <span>{{ menu.title }}</span>
    </el-menu-item>
  </template>
</template>

<script setup>
import MenuTree from './MenuTree.vue'

defineProps({
  menus: { type: Array, default: () => [] }
})
</script>
