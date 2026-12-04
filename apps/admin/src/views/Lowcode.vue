<template>
  <el-row :gutter="16">
    <el-col :span="14">
      <el-card>
        <template #header>JSON Schema 渲染（联动 / 必填 / 栅格）</template>
        <ProForm v-model="form" :schema="DEMO_SCHEMA" />
      </el-card>
    </el-col>
    <el-col :span="10">
      <el-card>
        <template #header>出码结果 · .vue 源码</template>
        <pre class="code">{{ code }}</pre>
        <el-button type="primary" @click="copy">一键复制</el-button>
      </el-card>
    </el-col>
  </el-row>
</template>

<script setup>
import { ref, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { DEMO_SCHEMA, generateVue, copyText } from '@portfolio/lowcode'
import ProForm from '../components/ProForm.vue'

const form = ref({})
const code = ref(generateVue(DEMO_SCHEMA))

watch(form, () => (code.value = generateVue(DEMO_SCHEMA)), { deep: true })

async function copy() {
  const succeeded = await copyText(code.value)
  ElMessage.success(succeeded ? '源码已复制到剪贴板' : '浏览器不支持自动复制，请手动选择')
}
</script>
