<template>
  <div class="pro-form">
    <SchemaRenderer
      ref="renderer"
      :schema="schema"
      :model-value="modelValue"
      @update:model-value="(value) => emit('update:modelValue', value)"
    />
    <el-button type="primary" @click="submit">提交</el-button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { SchemaRenderer } from '@portfolio/lowcode'

const props = defineProps({
  schema: { type: Array, default: () => [] },
  modelValue: { type: Object, default: () => ({}) }
})
const emit = defineEmits(['update:modelValue', 'submit'])
const renderer = ref(null)

function submit() {
  const errors = renderer.value?.validate?.() || []
  if (errors.length) {
    ElMessage.error(errors.join('；'))
    return
  }
  ElMessage.success('校验通过')
  emit('submit', props.modelValue)
}
</script>
