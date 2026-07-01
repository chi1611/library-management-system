import { Layout, Space, Button, Typography, theme, Switch } from 'antd'
import { LogoutOutlined } from '@ant-design/icons'
import { useContext, useMemo, useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import SidebarNav from './SidebarNav'
import { AuthContext } from '../context/auth'

const { Header, Content, Footer, Sider } = Layout

const labels: Record<string, string> = {
  dashboard: 'Dashboard',
  books: 'Quản lý Sách',
  inventory: 'Quản lý Kho',
  users: 'Quản lý Nhân sự',
  patrons: 'Quản lý Độc giả',
  circulation: 'Quản lý Mượn - Trả',
  fines: 'Quản lý Phiếu phạt',
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation()
  const { user, logout } = useContext(AuthContext)
  const {
    token: { colorBgContainer, colorText },
  } = theme.useToken()

  const pageTitle = useMemo(() => {
    const path = location.pathname.replace('/', '')
    return labels[path] ?? 'Thư viện'
  }, [location.pathname])

  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem('theme') === 'dark'
    } catch {
      return false
    }
  })

  useEffect(() => {
    if (dark) document.body.classList.add('dark')
    else document.body.classList.remove('dark')
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light')
    } catch {
      // Ignore storage errors in private mode
    }
  }, [dark])

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider
        width={260}
        style={{
          background: '#001529',
          paddingTop: 12,
        }}
      >
        <div className="logo">
          <Typography.Title level={4} style={{ color: '#fff', margin: 0 }}>
            Library System
          </Typography.Title>
        </div>
        <SidebarNav />
      </Sider>

      <Layout>
        <Header
          style={{
            padding: '0 24px',
            background: colorBgContainer,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div>
            <Typography.Title level={4} style={{ margin: 0, color: colorText }}>
              {pageTitle}
            </Typography.Title>
          </div>
          <Space>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Typography.Text type="secondary">Dark</Typography.Text>
              <Switch checked={dark} onChange={(v) => setDark(v)} />
            </div>
            <div style={{ color: colorText, textAlign: 'right' }}>
              <Typography.Text type="secondary">Xin chào,</Typography.Text>
              <br />
              <Typography.Text strong>{user?.name ?? 'Khách'}</Typography.Text>
              <br />
              <Typography.Text type="secondary">{user?.role ?? 'Khách'}</Typography.Text>
            </div>
            <Button icon={<LogoutOutlined />} onClick={logout}>
              Đăng xuất
            </Button>
          </Space>
        </Header>

        <Content style={{ margin: '24px', minHeight: 0 }}>
          <div className="page-content" style={{ padding: 24, minHeight: 560, background: colorBgContainer }}>
            {children}
          </div>
        </Content>

        <Footer style={{ textAlign: 'center' }}>
          Hệ thống Quản lý Thư viện ©2026
        </Footer>
      </Layout>
    </Layout>
  )
}
