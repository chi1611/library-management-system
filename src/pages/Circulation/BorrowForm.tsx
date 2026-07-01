import { Button, Card, Form, Input, Space, Typography, message } from 'antd'
import { useState } from 'react'

export default function BorrowForm() {
  const [scannedCode, setScannedCode] = useState('')
  const [form] = Form.useForm()

  const handleScan = () => {
    const simulatedValue = 'BK-001-001'
    setScannedCode(simulatedValue)
    message.success(`Đã quét mã: ${simulatedValue}`)
  }

  const handleSubmit = async () => {
    const values = await form.validateFields()
    message.success(`Phiếu mượn cho ${values.memberName} với mã sách ${scannedCode || values.barcode} đã được tạo.`)
    form.resetFields()
    setScannedCode('')
  }

  return (
    <Card title="Mượn sách bằng QR / Barcode" style={{ marginBottom: 24 }}>
      <Typography.Paragraph>
        Sinh viên quét mã QR hoặc nhập mã barcode để tạo phiếu mượn.
      </Typography.Paragraph>
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        <Button type="primary" onClick={handleScan}>
          Giả lập quét mã QR
        </Button>
        <Typography.Text strong>Mã đã quét: {scannedCode || 'Chưa có mã nào'}</Typography.Text>
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item
            name="memberName"
            label="Tên độc giả"
            rules={[{ required: true, message: 'Nhập tên độc giả' }]}
          >
            <Input placeholder="Nhập tên sinh viên / giảng viên" />
          </Form.Item>
          <Form.Item
            name="barcode"
            label="Barcode / QR code"
            rules={[{ required: !scannedCode, message: 'Nhập barcode nếu chưa quét mã' }]}
          >
            <Input placeholder="Hoặc nhập mã barcode thủ công" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit">
              Tạo phiếu mượn
            </Button>
          </Form.Item>
        </Form>
      </Space>
    </Card>
  )
}
