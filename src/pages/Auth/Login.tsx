import { Card, Form, Input, Button, Typography } from 'antd'
import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../../context/auth'

export default function LoginPage() {
  const { login } = useContext(AuthContext)
  const navigate = useNavigate()

  const onFinish = () => {
    // For demo, just call login
    login()
    navigate('/dashboard')
  }

  return (
    <Card style={{ maxWidth: 420, margin: '80px auto' }}>
      <Typography.Title level={3}>Đăng nhập</Typography.Title>
      <Form layout="vertical" onFinish={onFinish}>
        <Form.Item name="username" label="Tên đăng nhập" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name="password" label="Mật khẩu" rules={[{ required: true }]}>
          <Input.Password />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit">
            Đăng nhập
          </Button>
        </Form.Item>
      </Form>
    </Card>
  )
}
