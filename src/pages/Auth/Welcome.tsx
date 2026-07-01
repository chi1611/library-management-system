import { Button, Card, Typography } from 'antd'
import { Link } from 'react-router-dom'

export default function Welcome() {
  return (
    <Card style={{ maxWidth: 800, margin: '40px auto', textAlign: 'center' }}>
      <Typography.Title level={2}>Chào mừng đến với Hệ thống Quản lý Thư viện</Typography.Title>
      <Typography.Paragraph>
        Truy cập nhanh để quản lý sách, kho, độc giả và giao dịch mượn - trả.
      </Typography.Paragraph>
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 24 }}>
        <Button type="primary">
          <Link to="/login">Đăng nhập</Link>
        </Button>
        <Button>
          <Link to="/dashboard">Vào hệ thống</Link>
        </Button>
      </div>
    </Card>
  )
}
