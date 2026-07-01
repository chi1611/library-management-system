import { Form, Input, Modal, Select, message } from 'antd'
import { useEffect } from 'react'
import type { Book } from './types'

const { Option } = Select

export default function EditBookModal({
  open,
  book,
  onUpdate,
  onClose,
}: {
  open: boolean
  book: Book | null
  onUpdate: (book: Book) => void
  onClose: () => void
}) {
  const [form] = Form.useForm()

  useEffect(() => {
    form.setFieldsValue(book || {})
  }, [book, form])

  const handleOk = async () => {
    try {
      const values = await form.validateFields()
      const updated = { ...book, ...values }
      onUpdate(updated)
      message.success('Cập nhật sách thành công')
      onClose()
    } catch {
      // validation failed
    }
  }

  return (
    <Modal title="Sửa sách" open={open} onOk={handleOk} onCancel={onClose} okText="Lưu">
      <Form form={form} layout="vertical">
        <Form.Item name="title" label="Tiêu đề" rules={[{ required: true }]}> 
          <Input />
        </Form.Item>
        <Form.Item name="author" label="Tác giả" rules={[{ required: true }]}> 
          <Input />
        </Form.Item>
        <Form.Item name="category" label="Thể loại" rules={[{ required: true }]}> 
          <Select>
            <Option value="Công nghệ">Công nghệ</Option>
            <Option value="Quản lý">Quản lý</Option>
            <Option value="Giáo trình">Giáo trình</Option>
            <Option value="Văn học">Văn học</Option>
          </Select>
        </Form.Item>
        <Form.Item name="status" label="Trạng thái">
          <Select>
            <Option value="Sẵn sàng">Sẵn sàng</Option>
            <Option value="Mượn">Mượn</Option>
            <Option value="Bảo quản">Bảo quản</Option>
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  )
}
