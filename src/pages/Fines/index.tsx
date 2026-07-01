import { Card, Table, Tag, Typography } from 'antd'

const fines = [
  { key: '1', member: 'Nguyễn Văn D', amount: '150.000đ', reason: 'Quá hạn', status: 'Chưa thanh toán' },
  { key: '2', member: 'Trần Thị E', amount: '0đ', reason: 'Đã hoàn trả', status: 'Hoàn thành' },
  { key: '3', member: 'Lê Thị F', amount: '75.000đ', reason: 'Hư hỏng bìa', status: 'Chưa thanh toán' },
]

const columns = [
  { title: 'Độc giả', dataIndex: 'member', key: 'member' },
  { title: 'Số tiền', dataIndex: 'amount', key: 'amount' },
  { title: 'Lý do', dataIndex: 'reason', key: 'reason' },
  {
    title: 'Trạng thái',
    dataIndex: 'status',
    key: 'status',
    render: (value: string) => (
      <Tag color={value === 'Hoàn thành' ? 'green' : 'volcano'}>{value}</Tag>
    ),
  },
]

export default function FinesPage() {
  return (
    <>
      <Typography.Title level={2}>Quản lý Phiếu phạt</Typography.Title>
      <Typography.Paragraph>
        Xem chi tiết tiền phạt, trạng thái thanh toán và lý do quá hạn.
      </Typography.Paragraph>

      <Card title="Danh sách phiếu phạt" style={{ marginTop: 16 }}>
        <Table columns={columns} dataSource={fines} pagination={false} />
      </Card>
    </>
  )
}
