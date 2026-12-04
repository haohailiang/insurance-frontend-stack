<template>
  <div class="menu-tree">
    <template v-for="menu in menus">
      <el-submenu v-if="menu.children && menu.children.length" :key="menu.id" :index="menu.path">
        <template slot="title">{{ menu.title }}</template>
        <MenuTree :menus="menu.children" />
      </el-submenu>
      <el-menu-item v-else :key="menu.id" :index="menu.path">{{ menu.title }}</el-menu-item>
    </template>
  </div>
</template>

<script>
import MenuTree from './MenuTree.vue'
export default {
  name: 'MenuTree',
  components: { MenuTree },
  props: { menus: { type: Array, default: () => [] } }
}
</script>
