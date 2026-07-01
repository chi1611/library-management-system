import { Button, Form, Input, Modal, Select, message } from 'antd'
import { useState } from 'react'
import type { Book } from './types'

const { Option } = Select

export default function AddBookModal({ onAdd }: { onAdd?: (book: Book) => void }) {
  const [open, setOpen] = useState(false)
  const [confirmLoading, setConfirmLoading] = useState(false)
  const [form] = Form.useForm()

  const showModal = () => setOpen(true)
  const handleCancel = () => setOpen(false)

  const handleOk = async () => {
    try {
      const values = await form.validateFields()
      setConfirmLoading(true)
      await new Promise((resolve) => setTimeout(resolve, 500))
      setConfirmLoading(false)
      setOpen(false)
      form.resetFields()

      const newBook = {
        key: String(Date.now()),
        title: values.title,
        author: values.author,
        category: values.category,
        status: 'Sẵn sàng',
      }

      message.success(`Đã thêm sách mới: ${values.title}`)
      onAdd?.(newBook)
    } catch {
      // validation failed
    }
  }

  return (
    <>
      <Button type="primary" onClick={showModal} style={{ marginBottom: 16 }}>
        Thêm sách mới
      </Button>
      <Modal
        title="Thêm sách mới"
        open={open}
        onOk={handleOk}
        confirmLoading={confirmLoading}
        onCancel={handleCancel}
        okText="Lưu"
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="title"
            label="Tiêu đề"
            rules={[{ required: true, message: 'Vui lòng nhập tiêu đề sách' }]}
          >
            <Input placeholder="Nhập tiêu đề sách" />
          </Form.Item>
          <Form.Item
            name="author"
            label="Tác giả"
            rules={[{ required: true, message: 'Vui lòng nhập tên tác giả' }]}
          >
            <Input placeholder="Nhập tên tác giả" />
          </Form.Item>
          <Form.Item
            name="category"
            label="Thể loại"
            rules={[{ required: true, message: 'Vui lòng chọn thể loại' }]}
          >
            <Select placeholder="Chọn thể loại">
              <Option value="Công nghệ">Công nghệ</Option>
              <Option value="Quản lý">Quản lý</Option>
              <Option value="Giáo trình">Giáo trình</Option>
              <Option value="Văn học">Văn học</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </>
  )
}
