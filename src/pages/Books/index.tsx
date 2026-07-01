import { Card, Typography, Input, Row, Col, Select, message } from 'antd'
import { useEffect, useMemo, useState } from 'react'
import AddBookModal from './AddBookModal'
import BookList from './BookList'
import EditBookModal from './EditBookModal'
import booksData from '../../mock/books.json'
import type { Book } from './types'

const { Search } = Input

export default function BooksPage() {
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<string | undefined>(undefined)
  const [editing, setEditing] = useState<Book | null>(null)

  useEffect(() => {
    const t = setTimeout(() => {
      setBooks(booksData)
      setLoading(false)
    }, 600)
    return () => clearTimeout(t)
  }, [])

  const categories = useMemo(() => Array.from(new Set(books.map((b) => b.category))), [books])

  const filtered = books.filter((b) => {
    const q = query.trim().toLowerCase()
    const matchesQuery = !q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)
    const matchesCategory = !category || b.category === category
    return matchesQuery && matchesCategory
  })

  const handleAdd = (book: Book) => setBooks((s) => [book, ...s])
  const handleUpdate = (book: Book) => setBooks((s) => s.map((b) => (b.key === book.key ? book : b)))
  const handleDelete = (key: string) => {
    setBooks((s) => s.filter((b) => b.key !== key))
    message.success('Đã xóa sách')
  }

  return (
    <>
      <Typography.Title level={2}>Quản lý Sách</Typography.Title>
      <Typography.Paragraph>
        Quản lý đầu sách, thể loại, tác giả và trạng thái sẵn sàng.
      </Typography.Paragraph>

      <Card style={{ marginTop: 16 }}>
        <Row gutter={[12, 12]} align="middle">
          <Col xs={24} sm={12} md={10} lg={8}>
            <Search placeholder="Tìm theo tiêu đề hoặc tác giả" onSearch={(v) => setQuery(v)} allowClear />
          </Col>
          <Col xs={12} sm={6} md={4} lg={4}>
            <Select placeholder="Loại" style={{ width: '100%' }} allowClear onChange={(v) => setCategory(v)}>
              {categories.map((c) => (
                <Select.Option key={c} value={c}>
                  {c}
                </Select.Option>
              ))}
            </Select>
          </Col>
          <Col xs={12} sm={6} md={10} lg={12} style={{ textAlign: 'right' }}>
            <AddBookModal onAdd={handleAdd} />
          </Col>
        </Row>

        <div style={{ marginTop: 16 }}>
          <BookList books={filtered} loading={loading} onEdit={(b) => setEditing(b)} onDelete={handleDelete} />
        </div>

        <EditBookModal open={!!editing} book={editing} onUpdate={handleUpdate} onClose={() => setEditing(null)} />
      </Card>
    </>
  )
}
