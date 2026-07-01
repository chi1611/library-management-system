import { Card, Col, Row, Statistic, Typography } from 'antd'

const stats = [
  { title: 'Tổng đầu sách', value: 1_293 },
  { title: 'Bản sao có sẵn', value: 842 },
  { title: 'Độc giả đang mượn', value: 128 },
  { title: 'Phiếu phạt cần xử lý', value: 12 },
]

export default function DashboardPage() {
  return (
    <>
      <Typography.Title level={2}>Bảng điều khiển thư viện</Typography.Title>
      <Typography.Paragraph>
        Trang tổng quan cho phép theo dõi nhanh tình trạng kho sách, mượn trả và quản lý độc giả.
      </Typography.Paragraph>

      <Row gutter={[24, 24]}>
        {stats.map((item) => (
          <Col xs={24} sm={12} md={12} lg={6} key={item.title}>
            <Card>
              <Statistic title={item.title} value={item.value} />
            </Card>
          </Col>
        ))}
      </Row>
    </>
  )
}
