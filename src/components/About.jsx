import './About.css'

function About() {
  return (
    <section className="about">
      <div className="about-card">
        <h2 className="section-title">关于我</h2>
        
        <div className="info-group">
          <h3 className="info-label">现在主要在做</h3>
          <p className="info-value">整理自己的作品和写作方向</p>
        </div>

        <div className="info-group">
          <h3 className="info-label">兴趣</h3>
          <div className="tags">
            <span className="tag">AI 应用</span>
            <span className="tag">写作</span>
            <span className="tag">旅行</span>
          </div>
        </div>

        <div className="info-group">
          <h3 className="info-label">特点</h3>
          <p className="info-value特点">喜欢把复杂问题讲成人话</p>
        </div>

        <div className="action-area">
          <button className="primary-btn">查看我的作品</button>
        </div>
      </div>
    </section>
  )
}

export default About
