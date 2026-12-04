import { defineComponent, h, reactive, watch } from 'vue'
import {
  ElButton,
  ElCol,
  ElDatePicker,
  ElFormItem,
  ElInput,
  ElOption,
  ElRadio,
  ElRadioGroup,
  ElRow,
  ElSelect
} from 'element-plus'

function linkageState(field, model) {
  let visible = true
  let disabled = false
  for (const rule of field.linkage || []) {
    const matched = model[rule.field] === rule.equals
    if (rule.action === 'show') visible = matched
    if (rule.action === 'hide') visible = !matched
    if (rule.action === 'disable') disabled = matched
    if (rule.action === 'enable') disabled = !matched
  }
  return { visible, disabled }
}

export default defineComponent({
  name: 'SchemaRenderer',
  props: {
    schema: { type: Array, default: () => [] },
    modelValue: { type: Object, default: () => ({}) }
  },
  emits: ['update:modelValue'],
  setup(props, { emit, expose }) {
    const model = reactive({ ...props.modelValue })
    watch(
      () => props.modelValue,
      (value) => Object.assign(model, value),
      { deep: true }
    )
    watch(model, (value) => emit('update:modelValue', { ...value }), { deep: true })

    function renderControl(field, disabled) {
      const common = {
        modelValue: model[field.field],
        disabled,
        placeholder: field.props?.placeholder || '',
        'onUpdate:modelValue': (value) => {
          model[field.field] = value
        }
      }
      switch (field.type) {
        case 'textarea':
          return h(ElInput, { ...common, type: 'textarea', rows: field.props?.rows || 3 })
        case 'number':
          return h(ElInput, { ...common, type: 'number' })
        case 'date':
          return h(ElDatePicker, { ...common, valueFormat: 'YYYY-MM-DD', style: 'width:100%' })
        case 'select':
          return h(
            ElSelect,
            { ...common, style: 'width:100%' },
            () => (field.props?.options || []).map((option) =>
              h(ElOption, { label: option.label, value: option.value })
            )
          )
        case 'radio':
          return h(
            ElRadioGroup,
            common,
            () => (field.props?.options || []).map((option) =>
              h(ElRadio, { label: option.value }, () => option.label)
            )
          )
        default:
          return h(ElInput, common)
      }
    }

    function validate() {
      const errors = []
      for (const field of props.schema) {
        const { visible, disabled } = linkageState(field, model)
        if (!visible || disabled) continue
        for (const rule of field.rules || []) {
          const value = model[field.field]
          if (rule.required && (value === undefined || value === null || value === '')) {
            errors.push(rule.message || `${field.label}必填`)
          }
          if (rule.pattern && value && !new RegExp(rule.pattern).test(value)) {
            errors.push(rule.message || `${field.label}格式不正确`)
          }
        }
      }
      return errors
    }

    expose({ validate })

    return () =>
      h('div', { class: 'schema-renderer' }, [
        h(
          ElRow,
          { gutter: 16 },
          () =>
            props.schema
              .filter((field) => linkageState(field, model).visible)
              .map((field) =>
                h(
                  ElCol,
                  { span: field.grid?.span ?? 24 },
                  () =>
                    h(
                      ElFormItem,
                      { label: field.label, prop: field.field, rules: field.rules },
                      () => renderControl(field, linkageState(field, model).disabled)
                    )
                )
              )
        ),
        h(ElButton, { type: 'primary', onClick: () => validate() }, () => '校验并查看结果')
      ])
  }
})
