import { useState } from 'react'
import './DigitalTwin.css'

const questions = [
  {
    id: 1,
    question: '你现在在做什么？',
    answer: '最近在搭自己的个人主页，同时整理作品集。我希望把过去的写作和项目整理出来，形成一个清晰的作品展示。'
  },
  {
    id: 2,
    question: '你有哪些作品？',
    answer: '作品集还在整理中～主要是内容策划相关的案例，包括AI产品内容、AI应用方向的思考文章，以及一些知识整理类的内容。'
  },
  {
    id: 3,
    question: '怎么联系你？',
    answer: '可以通过邮箱 linan@example.com 联系我，或者直接在这个页面留言也很欢迎！'
  }
]

function DigitalTwin() {
  const [activeAnswer, setActiveAnswer] = useState(null)

  const handleQuestionClick = (id) => {
    setActiveAnswer(activeAnswer === id ? null : id)
  }

  return (
    <section className="digital-twin">
      <div className="twin-card">
        <div className="twin-header">
          <div className="twin-avatar">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=林安" alt="数字分身" />
          </div>
          <div className="twin-info">
            <h2 className="twin-title">林安的数字分身</h2>
            <p className="twin-desc">点击问题了解更多</p>
          </div>
          <div className="twin-status">
            <span className="status-dot"></span>
            <span className="status-text">在线</span>
          </div>
        </div>

        <div className="questions-list">
          {questions.map((q) => (
            <div key={q.id} className="question-item">
              <button 
                className={`question-btn ${activeAnswer === q.id ? 'active' : ''}`}
                onClick={() => handleQuestionClick(q.id)}
              >
                <span className="question-icon">💬</span>
                <span className="question-text">{q.question}</span>
                <span className="question-arrow">{activeAnswer === q.id ? '−' : '+'}</span>
              </button>
              {activeAnswer === q.id && (
                <div className="answer-box">
                  <p>{q.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default DigitalTwin
