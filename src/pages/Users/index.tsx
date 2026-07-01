import { Card, Table, Tag, Typography } from 'antd'

const users = [
  { key: '1', name: 'Trần Minh', role: 'Thủ thư', status: 'Hoạt động' },
  { key: '2', name: 'Phạm Lan', role: 'Admin', status: 'Hoạt động' },
  { key: '3', name: 'Nguyễn Hoàng', role: 'Nhân viên kho', status: 'Tạm nghỉ' },
]

const columns = [
  { title: 'Tên nhân sự', dataIndex: 'name', key: 'name' },
  { title: 'Vai trò', dataIndex: 'role', key: 'role' },
  {
    title: 'Trạng thái',
    dataIndex: 'status',
    key: 'status',
    render: (value: string) => (
      <Tag color={value === 'Hoạt động' ? 'green' : 'default'}>{value}</Tag>
    ),
  },
]

export default function UsersPage() {
  return (
    <>
      <Typography.Title level={2}>Quản lý Nhân sự</Typography.Title>
      <Typography.Paragraph>
        Quản lý tài khoản thủ thư, admin và nhân viên kho.
      </Typography.Paragraph>

      <Card title="Danh sách nhân sự" style={{ marginTop: 16 }}>
        <Table columns={columns} dataSource={users} pagination={false} />
      </Card>
    </>
  )
}
