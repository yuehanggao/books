import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import './AddBook.css'

function AddBook() {
  const navigate = useNavigate()
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    description: '',
    isbn: '',
    cover_url: '',
    category_id: ''
  })

  useEffect(() => {
    fetchCategories()
  }, [])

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
      alert('获取分类列表失败: ' + error.message)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.title || !formData.author) {
      alert('请填写标题和作者')
      return
    }

    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('books')
        .insert([{
          title: formData.title,
          author: formData.author,
          description: formData.description,
          isbn: formData.isbn,
          cover_url: formData.cover_url,
          category_id: formData.category_id || null
        }])
        .select()

      if (error) throw error
      
      alert('图书添加成功！')
      navigate('/')
    } catch (error) {
      console.error('添加图书失败:', error)
      alert('添加图书失败: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="add-book">
      <div className="form-container">
        <h1>📝 添加新图书</h1>
        <form onSubmit={handleSubmit} className="book-form">
          <div className="form-group">
            <label htmlFor="title">书名 *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="请输入书名"
            />
          </div>

          <div className="form-group">
            <label htmlFor="author">作者 *</label>
            <input
              type="text"
              id="author"
              name="author"
              value={formData.author}
              onChange={handleChange}
              required
              placeholder="请输入作者姓名"
            />
          </div>

          <div className="form-group">
            <label htmlFor="category_id">分类</label>
            <select
              id="category_id"
              name="category_id"
              value={formData.category_id}
              onChange={handleChange}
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
              onChange={handleChange}
              placeholder="请输入ISBN号"
            />
          </div>

          <div className="form-group">
            <label htmlFor="cover_url">封面图片URL</label>
            <input
              type="url"
              id="cover_url"
              name="cover_url"
              value={formData.cover_url}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">简介</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="5"
              placeholder="请输入图书简介"
            />
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate('/')}
            >
              取消
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? '添加中...' : '添加图书'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddBook




