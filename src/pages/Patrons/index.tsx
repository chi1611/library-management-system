import { Card, Table, Tag, Typography } from 'antd'

const patrons = [
  { key: '1', name: 'Nguyễn Văn D', type: 'Sinh viên', cardStatus: 'Kích hoạt' },
  { key: '2', name: 'Trần Thị E', type: 'Giảng viên', cardStatus: 'Hết hạn' },
  { key: '3', name: 'Lê Thị F', type: 'Sinh viên', cardStatus: 'Kích hoạt' },
]

const columns = [
  { title: 'Tên độc giả', dataIndex: 'name', key: 'name' },
  { title: 'Loại', dataIndex: 'type', key: 'type' },
  {
    title: 'Trạng thái thẻ',
    dataIndex: 'cardStatus',
    key: 'cardStatus',
    render: (value: string) => (
      <Tag color={value === 'Kích hoạt' ? 'green' : 'red'}>{value}</Tag>
    ),
  },
]

export default function PatronsPage() {
  return (
    <>
      <Typography.Title level={2}>Quản lý Độc giả</Typography.Title>
      <Typography.Paragraph>
        Quản lý thông tin độc giả, sinh viên, giảng viên và trạng thái thẻ mượn.
      </Typography.Paragraph>

      <Card title="Danh sách độc giả" style={{ marginTop: 16 }}>
        <Table columns={columns} dataSource={patrons} pagination={false} />
      </Card>
    </>
  )
}
