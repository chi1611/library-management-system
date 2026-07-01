import { Card, Table, Tag, Typography } from 'antd'

const inventory = [
  { key: '1', barcode: 'BK-001-001', title: 'Lập trình React', location: 'Kệ A2', condition: 'Tốt' },
  { key: '2', barcode: 'BK-002-004', title: 'Quản trị thư viện', location: 'Kệ B1', condition: 'Mượn' },
  { key: '3', barcode: 'BK-003-007', title: 'Kỹ thuật phần mềm', location: 'Kệ A1', condition: 'Tốt' },
]

const columns = [
  { title: 'Barcode', dataIndex: 'barcode', key: 'barcode' },
  { title: 'Tiêu đề', dataIndex: 'title', key: 'title' },
  { title: 'Vị trí', dataIndex: 'location', key: 'location' },
  {
    title: 'Tình trạng',
    dataIndex: 'condition',
    key: 'condition',
    render: (value: string) => (
      <Tag color={value === 'Tốt' ? 'green' : 'volcano'}>{value}</Tag>
    ),
  },
]

export default function InventoryPage() {
  return (
    <>
      <Typography.Title level={2}>Quản lý Kho</Typography.Title>
      <Typography.Paragraph>
        Theo dõi kho sách, mã vạch bản sao và vị trí kệ.
      </Typography.Paragraph>

      <Card title="Danh sách bản sao sách" style={{ marginTop: 16 }}>
        <Table columns={columns} dataSource={inventory} pagination={false} />
      </Card>
    </>
  )
}
