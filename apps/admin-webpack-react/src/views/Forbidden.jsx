import { Button, Result } from 'antd'
import { useNavigate } from 'react-router-dom'

export default function Forbidden() {
  const navigate = useNavigate()
  return <Result status="403" title="403 无权限" extra={<Button type="primary" onClick={() => navigate('/')}>返回首页</Button>} />
}
