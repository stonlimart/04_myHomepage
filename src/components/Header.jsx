import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="avatar-container">
        <div className="avatar">
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=林安" alt="头像" />
        </div>
        <div className="avatar-glow"></div>
      </div>
      <h1 className="name">林安</h1>
      <p className="tagline">一个正在学习用 AI 做产品的内容策划</p>
    </header>
  )
}

export default Header
