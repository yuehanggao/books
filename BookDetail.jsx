import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import './BookDetail.css'

function BookDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [book, setBook] = useState(null)
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [categories, setCategories] = useState([])
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    description: '',
    isbn: '',
    cover_url: '',
    category_id: ''
  })
  const [reviewForm, setReviewForm] = useState({
    reviewer_name: '',
    rating: 5,
    comment: ''
  })

  useEffect(() => {
    fetchBook()
    fetchReviews()
    fetchCategories()
  }, [id])

  const fetchBook = async () => {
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
        .eq('id', id)
        .single()

      if (error) throw error
      setBook(data)
      setFormData({
        title: data.title || '',
        author: data.author || '',
        description: data.description || '',
        isbn: data.isbn || '',
        cover_url: data.cover_url || '',
        category_id: data.category_id || ''
      })
    } catch (error) {
      console.error('获取图书详情失败:', error)
      alert('获取图书详情失败: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const fetchReviews = async () => {
    try {
      const { data, error } = await supabase
        .from('reviews')
        .select('*')
        .eq('book_id', id)
        .order('created_at', { ascending: false })

      if (error) throw error
      setReviews(data || [])
    } catch (error) {
      console.error('获取评论失败:', error)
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

  const handleUpdate = async (e) => {
    e.preventDefault()
    
    try {
      setLoading(true)
      const { error } = await supabase
        .from('books')
        .update({
          title: formData.title,
          author: formData.author,
          description: formData.description,
          isbn: formData.isbn,
          cover_url: formData.cover_url,
          category_id: formData.category_id || null
        })
        .eq('id', id)

      if (error) throw error
      
      alert('更新成功！')
      setEditing(false)
      fetchBook()
    } catch (error) {
      console.error('更新图书失败:', error)
      alert('更新图书失败: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm('确定要删除这本图书吗？')) return

    try {
      const { error } = await supabase
        .from('books')
        .delete()
        .eq('id', id)

      if (error) throw error
      alert('删除成功！')
      navigate('/')
    } catch (error) {
      console.error('删除图书失败:', error)
      alert('删除图书失败: ' + error.message)
    }
  }

  const handleReviewSubmit = async (e) => {
    e.preventDefault()
    
    if (!reviewForm.reviewer_name || !reviewForm.comment) {
      alert('请填写评论者姓名和评论内容')
      return
    }

    try {
      const { error } = await supabase
        .from('reviews')
        .insert([{
          book_id: id,
          reviewer_name: reviewForm.reviewer_name,
          rating: reviewForm.rating,
          comment: reviewForm.comment
        }])

      if (error) throw error
      
      alert('评论添加成功！')
      setReviewForm({
        reviewer_name: '',
        rating: 5,
        comment: ''
      })
      fetchReviews()
    } catch (error) {
      console.error('添加评论失败:', error)
      alert('添加评论失败: ' + error.message)
    }
  }

  if (loading && !book) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>加载中...</p>
      </div>
    )
  }

  if (!book) {
    return (
      <div className="error-state">
        <p>图书不存在</p>
        <Link to="/" className="btn btn-primary">返回首页</Link>
      </div>
    )
  }

  return (
    <div className="book-detail">
      <Link to="/" className="back-link">← 返回首页</Link>

      {!editing ? (
        <div className="book-detail-content">
          <div className="book-detail-header">
            <div className="book-detail-cover">
              {book.cover_url ? (
                <img src={book.cover_url} alt={book.title} />
              ) : (
                <div className="book-placeholder-large">📖</div>
              )}
            </div>
            <div className="book-detail-info">
              <h1>{book.title}</h1>
              <p className="book-detail-author">作者: {book.author}</p>
              {book.categories && (
                <span className="book-category-large">
                  {book.categories.name}
                </span>
              )}
              {book.isbn && (
                <p className="book-isbn">ISBN: {book.isbn}</p>
              )}
              <div className="book-detail-actions">
                <button
                  className="btn btn-primary"
                  onClick={() => setEditing(true)}
                >
                  编辑
                </button>
                <button
                  className="btn btn-danger"
                  onClick={handleDelete}
                >
                  删除
                </button>
              </div>
            </div>
          </div>

          {book.description && (
            <div className="book-description-section">
              <h2>简介</h2>
              <p>{book.description}</p>
            </div>
          )}

          <div className="reviews-section">
            <h2>评论 ({reviews.length})</h2>
            
            <form onSubmit={handleReviewSubmit} className="review-form">
              <div className="review-form-row">
                <input
                  type="text"
                  placeholder="您的姓名"
                  value={reviewForm.reviewer_name}
                  onChange={(e) => setReviewForm({...reviewForm, reviewer_name: e.target.value})}
                  required
                />
                <select
                  value={reviewForm.rating}
                  onChange={(e) => setReviewForm({...reviewForm, rating: parseInt(e.target.value)})}
                >
                  <option value={5}>⭐⭐⭐⭐⭐</option>
                  <option value={4}>⭐⭐⭐⭐</option>
                  <option value={3}>⭐⭐⭐</option>
                  <option value={2}>⭐⭐</option>
                  <option value={1}>⭐</option>
                </select>
              </div>
              <textarea
                placeholder="写下您的评论..."
                value={reviewForm.comment}
                onChange={(e) => setReviewForm({...reviewForm, comment: e.target.value})}
                required
                rows="3"
              />
              <button type="submit" className="btn btn-primary">提交评论</button>
            </form>

            <div className="reviews-list">
              {reviews.length === 0 ? (
                <p className="no-reviews">暂无评论，快来发表第一条吧！</p>
              ) : (
                reviews.map((review) => (
                  <div key={review.id} className="review-item">
                    <div className="review-header">
                      <strong>{review.reviewer_name}</strong>
                      <span className="review-rating">
                        {'⭐'.repeat(review.rating)}
                      </span>
                      <span className="review-date">
                        {new Date(review.created_at).toLocaleDateString('zh-CN')}
                      </span>
                    </div>
                    <p className="review-comment">{review.comment}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="edit-form-container">
          <h1>编辑图书</h1>
          <form onSubmit={handleUpdate} className="book-form">
            <div className="form-group">
              <label htmlFor="title">书名 *</label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="author">作者 *</label>
              <input
                type="text"
                id="author"
                name="author"
                value={formData.author}
                onChange={(e) => setFormData({...formData, author: e.target.value})}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="category_id">分类</label>
              <select
                id="category_id"
                name="category_id"
                value={formData.category_id}
                onChange={(e) => setFormData({...formData, category_id: e.target.value})}
              >
                <option value="">请选择分类</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="isbn">ISBN</label>
              <input
                type="text"
                id="isbn"
                name="isbn"
                value={formData.isbn}
                onChange={(e) => setFormData({...formData, isbn: e.target.value})}
              />
            </div>

            <div className="form-group">
              <label htmlFor="cover_url">封面图片URL</label>
              <input
                type="url"
                id="cover_url"
                name="cover_url"
                value={formData.cover_url}
                onChange={(e) => setFormData({...formData, cover_url: e.target.value})}
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">简介</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                rows="5"
              />
            </div>

            <div className="form-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setEditing(false)}
              >
                取消
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? '保存中...' : '保存更改'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

export default BookDetail




