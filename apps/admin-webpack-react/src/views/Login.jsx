import { Button, Card, Space } from 'antd'
import { useLocation, useNavigate } from 'react-router-dom'
import { authStore } from '../auth'

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()

  async function enter(role) {
    await authStore.login(role)
    navigate(location.state?.from || '/dashboard', { replace: true })
  }

  return (
    <div className="login">
      <Card title="React18 + Webpack5 对照版" style={{ width: 400, textAlign: 'center' }}>
        <Space direction="vertical" style={{ width: '100%' }}>
          <Button type="primary" block onClick={() => enter('admin')}>管理员登录</Button>
          <Button block onClick={() => enter('user')}>普通用户登录</Button>
        </Space>
      </Card>
    </div>
  )
}
