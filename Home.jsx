import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import './Home.css'

function Home() {
  const [books, setBooks] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState(null)

  useEffect(() => {
    fetchBooks()
    fetchCategories()
  }, [])

  useEffect(() => {
    if (selectedCategory) {
      fetchBooksByCategory(selectedCategory)
    } else {
      fetchBooks()
    }
  }, [selectedCategory])

  const fetchBooks = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('books')
        .select(`
          *,
          categories (
            id,
            name
          )
        `)
        .order('created_at', { ascending: false })

      if (error) throw error
      setBooks(data || [])
    } catch (error) {
      console.error('获取图书列表失败:', error)
      alert('获取图书列表失败: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const fetchBooksByCategory = async (categoryId) => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('books')
        .select(`
          *,
          categories (
            id,
            name
          )
        `)
        .eq('category_id', categoryId)
        .order('created_at', { ascending: false })

      if (error) throw error
      setBooks(data || [])
    } catch (error) {
      console.error('按分类获取图书失败:', error)
      alert('按分类获取图书失败: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const fetchCategories = async () => {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('name')

      if (error) throw error
      setCategories(data || [])
    } catch (error) {
      console.error('获取分类列表失败:', error)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('确定要删除这本图书吗？')) return

    try {
      const { error } = await supabase
        .from('books')
        .delete()
        .eq('id', id)

      if (error) throw error
      alert('删除成功！')
      fetchBooks()
    } catch (error) {
      console.error('删除图书失败:', error)
      alert('删除图书失败: ' + error.message)
    }
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>加载中...</p>
      </div>
    )
  }

  return (
    <div className="home">
      <div className="home-header">
        <h1>📖 图书库</h1>
        <Link to="/add" className="btn btn-primary">
          + 添加新图书
        </Link>
      </div>

      <div className="category-filter">
        <button
          className={`category-btn ${selectedCategory === null ? 'active' : ''}`}
          onClick={() => setSelectedCategory(null)}
        >
          全部
        </button>
        {categories.map((category) => (
          <button
            key={category.id}
            className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category.id)}
          >
            {category.name}
          </button>
        ))}
      </div>

      {books.length === 0 ? (
        <div className="empty-state">
          <p>📚 暂无图书，快来添加第一本吧！</p>
          <Link to="/add" className="btn btn-primary">
            添加图书
          </Link>
        </div>
      ) : (
        <div className="books-grid">
          {books.map((book) => (
            <div key={book.id} className="book-card">
              <div className="book-cover">
                {book.cover_url ? (
                  <img src={book.cover_url} alt={book.title} />
                ) : (
                  <div className="book-placeholder">📖</div>
                )}
              </div>
              <div className="book-info">
                <h3>{book.title}</h3>
                <p className="book-author">作者: {book.author}</p>
                {book.categories && (
                  <span className="book-category">
                    {book.categories.name}
                  </span>
                )}
                <p className="book-description">
                  {book.description?.substring(0, 100)}
                  {book.description?.length > 100 ? '...' : ''}
                </p>
                <div className="book-actions">
                  <Link to={`/book/${book.id}`} className="btn btn-secondary">
                    查看详情
                  </Link>
                  <button
                    className="btn btn-danger"
                    onClick={() => handleDelete(book.id)}
                  >
                    删除
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Home




