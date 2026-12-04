function controlTemplate(field) {
  const props = field.props || {}
  const options = (props.options || [])
    .map((option) => `<el-option label="${option.label}" value="${option.value}" />`)
    .join('\n          ')
  switch (field.type) {
    case 'textarea':
      return `<el-input v-model="form.${field.field}" type="textarea" :rows="${props.rows || 3}" placeholder="${props.placeholder || ''}" />`
    case 'number':
      return `<el-input-number v-model="form.${field.field}" />`
    case 'date':
      return `<el-date-picker v-model="form.${field.field}" value-format="YYYY-MM-DD" />`
    case 'select':
      return `<el-select v-model="form.${field.field}" placeholder="${props.placeholder || ''}">\n          ${options}\n        </el-select>`
    case 'radio':
      return `<el-radio-group v-model="form.${field.field}">\n          ${options
            .replace(/el-option/g, 'el-radio')
            .replace(/value=/g, 'label=')}\n        </el-radio-group>`
    default:
      return `<el-input v-model="form.${field.field}" placeholder="${props.placeholder || ''}" />`
  }
}

export function generateVue(schema, _componentName = 'GeneratedForm') {
  const fields = schema
    .map((field) => {
      const rules = (field.rules || [])
        .map((rule) => (rule.required ? `{ required: true, message: '${rule.message || '必填'}' }` : ''))
        .filter(Boolean)
        .join(', ')
      const linkage = (field.linkage || [])
        .map((rule) => {
          if (rule.action === 'show') return `v-if="form.${rule.field} === '${rule.equals}'"`
          if (rule.action === 'disable') return `:disabled="form.${rule.field} === '${rule.equals}'"`
          return ''
        })
        .filter(Boolean)
        .join(' ')
      return `      <el-col :span="${field.grid?.span ?? 24}" ${linkage}>
        <el-form-item label="${field.label}" prop="${field.field}"${rules ? ` :rules="[${rules}]"` : ''}>
          ${controlTemplate(field)}
        </el-form-item>
      </el-col>`
    })
    .join('\n')

  const rules = Object.fromEntries(
    schema
      .filter((field) => field.rules?.length)
      .map((field) => [
        field.field,
        field.rules.map((rule) => ({
          required: !!rule.required,
          message: rule.message || `${field.label}必填`,
          trigger: 'blur'
        }))
      ])
  )

  return `<template>
  <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
    <el-row :gutter="16">
${fields}
    </el-row>
  </el-form>
</template>

<script setup>
import { reactive, ref } from 'vue'

const formRef = ref()
const form = reactive(${JSON.stringify(
    Object.fromEntries(schema.map((field) => [field.field, ''])),
    null,
    2
  )})
const rules = ${JSON.stringify(rules, null, 2)}

function validate() {
  return formRef.value?.validate()
}

defineExpose({ validate })
</script>
`
}

export async function copyText(text) {
  if (navigator?.clipboard?.writeText) {
    await navigator.clipboard.writeText(text)
    return true
  }
  return false
}
