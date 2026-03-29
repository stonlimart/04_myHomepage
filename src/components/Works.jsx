import './Works.css'

function Works() {
  return (
    <section className="works">
      <div className="works-card">
        <h2 className="section-title">我的作品</h2>
        
        <div className="works-list">
          <div className="work-item">
            <div className="work-icon">📝</div>
            <div className="work-content">
              <h3 className="work-title">AI 产品内容策划</h3>
              <p className="work-desc">为多个 AI 产品撰写产品文案和用户指南，帮助用户快速理解产品价值</p>
            </div>
          </div>

          <div className="work-item">
            <div className="work-icon">🤖</div>
            <div className="work-content">
              <h3 className="work-title">AI 应用方向思考</h3>
              <p className="work-desc">深入分析 AI 在不同场景的应用可能性，输出多篇深度分析文章</p>
            </div>
          </div>

          <div className="work-item">
            <div className="work-icon">📚</div>
            <div className="work-content">
              <h3 className="work-title">知识整理与分享</h3>
              <p className="work-desc">将复杂的技术概念转化为易懂的内容，帮助更多人入门 AI</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Works