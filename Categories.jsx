import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import './Categories.css'

function Categories() {
  const [categories, setCategories] = useState([])
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('created_at', { ascending: false })
    if (!error) setCategories(data || [])
  }

  const handleAdd = async (e) => {
    e.preventDefault()
    if (!name.trim()) return
    setLoading(true)
    const { error } = await supabase
      .from('categories')
      .insert([{ name: name.trim(), description: description.trim() || null }])
    setLoading(false)
    if (error) return alert('新增分类失败: ' + error.message)
    setName('')
    setDescription('')
    fetchCategories()
  }

  const handleDelete = async (id) => {
    if (!confirm('确定删除该分类吗？')) return
    const { error } = await supabase
      .from('categories')
      .delete()
      .eq('id', id)
    if (error) return alert('删除失败: ' + error.message)
    fetchCategories()
  }

  return (
    <div className="categories-page">
      <div className="header-row">
        <h1>🏷️ 分类管理</h1>
      </div>

      <form onSubmit={handleAdd} className="category-form">
        <input
          type="text"
          placeholder="分类名称"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="分类描述（可选）"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button className="btn btn-primary" type="submit" disabled={loading}>
          {loading ? '添加中...' : '添加分类'}
        </button>
      </form>

      <div className="category-list">
        {categories.length === 0 ? (
          <p className="empty-tip">暂无分类</p>
        ) : (
          categories.map((c) => (
            <div className="category-item" key={c.id}>
              <div className="meta">
                <div className="name">{c.name}</div>
                {c.description && <div className="desc">{c.description}</div>}
              </div>
              <button className="btn btn-danger" onClick={() => handleDelete(c.id)}>删除</button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Categories
