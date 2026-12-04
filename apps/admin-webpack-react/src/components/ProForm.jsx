import { Button, DatePicker, Form, Input, Radio, Select, message } from 'antd'

function linkage(field, values) {
  let visible = true
  let disabled = false
  for (const rule of field.linkage || []) {
    const matched = values[rule.field] === rule.equals
    if (rule.action === 'show') visible = matched
    if (rule.action === 'disable') disabled = matched
  }
  return { visible, disabled }
}

function control(field, disabled) {
  const props = { disabled, placeholder: field.props?.placeholder }
  switch (field.type) {
    case 'textarea':
      return <Input.TextArea rows={field.props?.rows || 3} {...props} />
    case 'select':
      return <Select options={field.props?.options || []} {...props} />
    case 'radio':
      return <Radio.Group options={field.props?.options || []} {...props} />
    case 'date':
      return <DatePicker style={{ width: '100%' }} {...props} />
    default:
      return <Input {...props} />
  }
}

export default function ProForm({ schema }) {
  const [form] = Form.useForm()
  const values = Form.useWatch([], form) || {}

  async function submit() {
    try {
      await form.validateFields()
      message.success('校验通过')
    } catch {
      message.error('请检查必填项')
    }
  }

  return (
    <Form form={form} layout="vertical">
      {schema.filter((field) => linkage(field, values).visible).map((field) => (
        <Form.Item
          key={field.field}
          name={field.field}
          label={field.label}
          rules={(field.rules || []).map((rule) => ({ required: rule.required, message: rule.message }))}
        >
          {control(field, linkage(field, values).disabled)}
        </Form.Item>
      ))}
      <Button type="primary" onClick={submit}>提交</Button>
    </Form>
  )
}
