import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import AddBook from './pages/AddBook'
import BookDetail from './pages/BookDetail'
import Categories from './pages/Categories'
import './App.css'

function App() {
  return (
    <Router>
      <div className="app">
        <nav className="navbar">
          <div className="nav-container">
            <Link to="/" className="nav-logo">
              📚 图书管理系统
            </Link>
            <div className="nav-menu">
              <Link to="/" className="nav-link">首页</Link>
              <Link to="/add" className="nav-link">添加图书</Link>
              <Link to="/categories" className="nav-link">分类管理</Link>
            </div>
          </div>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/add" element={<AddBook />} />
            <Route path="/book/:id" element={<BookDetail />} />
            <Route path="/categories" element={<Categories />} />
          </Routes>
        </main>

        <footer className="footer">
          <p>© 2025 图书管理系统 - 使用 Supabase 和 Netlify 构建</p>
        </footer>
      </div>
    </Router>
  )
}

export default App




