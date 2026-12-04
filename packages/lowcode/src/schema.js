export const FIELD_TYPES = ['input', 'textarea', 'number', 'select', 'radio', 'date']

export const DEMO_SCHEMA = [
  {
    type: 'input',
    field: 'holder',
    label: '投保人姓名',
    grid: { span: 12 },
    rules: [{ required: true, message: '请输入投保人姓名' }],
    props: { placeholder: '请输入姓名' }
  },
  {
    type: 'select',
    field: 'product',
    label: '保险产品',
    grid: { span: 12 },
    rules: [{ required: true, message: '请选择保险产品' }],
    props: {
      options: [
        { label: '康健重疾险', value: 'critical' },
        { label: '安行意外险', value: 'accident' },
        { label: '安稳医疗险', value: 'medical' }
      ],
      placeholder: '请选择产品'
    },
    linkage: [{ field: 'holder', equals: '', action: 'disable', message: '请先填写投保人' }]
  },
  {
    type: 'radio',
    field: 'needInvoice',
    label: '是否需要发票',
    grid: { span: 12 },
    props: { options: [{ label: '是', value: 'yes' }, { label: '否', value: 'no' }] }
  },
  {
    type: 'input',
    field: 'invoiceNo',
    label: '发票抬头',
    grid: { span: 12 },
    rules: [{ required: true, message: '请填写发票抬头' }],
    linkage: [{ field: 'needInvoice', equals: 'yes', action: 'show' }]
  },
  {
    type: 'date',
    field: 'effectiveDate',
    label: '生效日期',
    grid: { span: 12 },
    rules: [{ required: true, message: '请选择生效日期' }]
  },
  {
    type: 'textarea',
    field: 'remark',
    label: '备注',
    grid: { span: 24 },
    props: { rows: 3, placeholder: '选填' }
  }
]

export function validateSchema(schema) {
  const errors = []
  const fields = new Set()
  for (const field of schema) {
    if (!FIELD_TYPES.includes(field.type)) errors.push(`未知类型: ${field.type}`)
    if (!field.field) errors.push('字段缺少 field')
    if (fields.has(field.field)) errors.push(`字段重复: ${field.field}`)
    fields.add(field.field)
    for (const rule of field.linkage || []) {
      if (!fields.has(rule.field) && !schema.some((f) => f.field === rule.field)) {
        errors.push(`联动字段不存在: ${rule.field}`)
      }
    }
  }
  return errors
}
