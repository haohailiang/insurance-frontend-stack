import { Button, Layout as ALayout, Menu, Space } from 'antd'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { authStore, useAuth } from '../auth'

const { Header, Sider, Content } = ALayout

export default function Layout() {
  const auth = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const items = auth.menus.map((menu) => ({
    key: menu.path,
    label: menu.title,
    children: menu.children?.map((child) => ({ key: child.path, label: child.title }))
  }))

  async function switchRole(role) {
    await authStore.login(role)
    window.location.reload()
  }

  return (
    <ALayout style={{ minHeight: '100vh' }}>
      <Sider theme="dark" width={220}>
        <div className="logo">新致保单中台 · React</div>
        <Menu
          theme="dark"
          mode="inline"
          items={items}
          selectedKeys={[location.pathname]}
          onClick={({ key }) => navigate(key)}
        />
      </Sider>
      <ALayout>
        <Header style={{ background: '#fff', display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
          <span style={{ marginRight: 'auto', fontWeight: 600 }}>{auth.userInfo?.name || '未登录'}</span>
          <Space>
            <Button type="link" onClick={() => switchRole('admin')}>管理员</Button>
            <Button type="link" onClick={() => switchRole('user')}>普通用户</Button>
            <Button danger size="small" onClick={() => { authStore.logout(); navigate('/login') }}>退出</Button>
          </Space>
        </Header>
        <Content style={{ padding: 16 }}>
          <Outlet />
        </Content>
      </ALayout>
    </ALayout>
  )
}
