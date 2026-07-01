import { Typography } from 'antd'
import BorrowForm from './BorrowForm'

export default function CirculationPage() {
  return (
    <>
      <Typography.Title level={2}>Quản lý Mượn - Trả</Typography.Title>
      <Typography.Paragraph>
        Tạo phiếu mượn, duyệt trả sách và theo dõi trạng thái dòng thời gian.
      </Typography.Paragraph>

      <BorrowForm />
    </>
  )
}
