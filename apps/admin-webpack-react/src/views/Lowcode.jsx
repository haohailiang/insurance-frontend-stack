import { Alert, Card } from 'antd'
import { DEMO_SCHEMA } from '@portfolio/lowcode/schema'
import ProForm from '../components/ProForm'

export default function Lowcode() {
  return (
    <Card title="JSON Schema 渲染（Ant Design 版）" style={{ maxWidth: 720 }}>
      <Alert type="info" message="与 Vite 主站共用 packages/lowcode 的 schema 定义" style={{ marginBottom: 16 }} />
      <ProForm schema={DEMO_SCHEMA} />
    </Card>
  )
}
