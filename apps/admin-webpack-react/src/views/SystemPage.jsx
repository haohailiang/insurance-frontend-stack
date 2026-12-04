import { Button, Card, Space } from 'antd'
import { createPolicyRows } from '@portfolio/shared'
import HasPermission from '../components/HasPermission'
import ProTable from '../components/ProTable'

export default function SystemPage() {
  return (
    <Card title="系统管理" extra={
      <Space>
        <HasPermission code="system:user"><Button type="primary">新增用户</Button></HasPermission>
        <HasPermission code="system:role"><Button>角色配置</Button></HasPermission>
      </Space>
    }>
      <ProTable columns={[
        { prop: 'policyNo', label: '编号', width: 200 },
        { prop: 'holder', label: '名称', width: 160 },
        { prop: 'status', label: '状态', width: 160 }
      ]} rows={createPolicyRows(50)} />
    </Card>
  )
}
