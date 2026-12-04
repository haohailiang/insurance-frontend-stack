import { Alert, Card, Col, Row, Space } from 'antd'

export default function Dashboard() {
  return (
    <Space direction="vertical" style={{ width: '100%' }} size="middle">
      <Row gutter={16}>
        <Col span={8}><Card>构建工具：Webpack 5</Card></Col>
        <Col span={8}><Card>框架：React 18</Card></Col>
        <Col span={8}><Card>组件库：Ant Design 5</Card></Col>
      </Row>
      <Alert type="info" message="权限路由由 schema 过滤后生成；keep-alive 等价方案见 ProTable 的 sessionStorage 恢复逻辑。" />
    </Space>
  )
}
