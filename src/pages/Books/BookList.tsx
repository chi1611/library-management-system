import { Table, Tag, Space, Button, Popconfirm, Skeleton } from 'antd'
import type { Book } from './types'

export default function BookList({
  books,
  loading,
  onEdit,
  onDelete,
}: {
  books: Book[]
  loading?: boolean
  onEdit: (book: Book) => void
  onDelete: (key: string) => void
}) {
  const columns = [
    { title: 'Tiêu đề', dataIndex: 'title', key: 'title' },
    { title: 'Tác giả', dataIndex: 'author', key: 'author' },
    { title: 'Thể loại', dataIndex: 'category', key: 'category' },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (value: string) => <Tag color={value === 'Mượn' ? 'orange' : 'green'}>{value}</Tag>,
    },
    {
      title: 'Hành động',
      key: 'actions',
      render: (_: unknown, record: Book) => (
        <Space>
          <Button size="small" onClick={() => onEdit(record)}>
            Sửa
          </Button>
          <Popconfirm title="Xóa sách này?" onConfirm={() => onDelete(record.key)} okText="Xóa" cancelText="Hủy">
            <Button size="small" danger>
              Xóa
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ]

  if (loading) return <Skeleton active paragraph={{ rows: 6 }} />

  return <Table columns={columns} dataSource={books} pagination={{ pageSize: 8 }} />
}
