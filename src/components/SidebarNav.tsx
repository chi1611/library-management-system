import { Menu } from 'antd'
import { Link, useLocation } from 'react-router-dom'

const navItems = [
  { key: '/dashboard', label: 'Dashboard' },
  { key: '/books', label: 'Quản lý Sách' },
  { key: '/inventory', label: 'Quản lý Kho' },
  { key: '/users', label: 'Quản lý Nhân sự' },
  { key: '/patrons', label: 'Quản lý Độc giả' },
  { key: '/circulation', label: 'Mượn - Trả' },
  { key: '/fines', label: 'Phiếu phạt' },
]

export default function SidebarNav() {
  const location = useLocation()
  const selectedKey = navItems.some((item) => item.key === location.pathname)
    ? location.pathname
    : '/dashboard'

  return (
    <Menu theme="dark" mode="inline" selectedKeys={[selectedKey]}>
      {navItems.map((item) => (
        <Menu.Item key={item.key}>
          <Link to={item.key}>{item.label}</Link>
        </Menu.Item>
      ))}
    </Menu>
  )
}
