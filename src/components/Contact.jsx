import './Contact.css'

function Contact() {
  return (
    <section className="contact">
      <div className="contact-card">
        <h2 className="section-title">联系我</h2>
        
        <div className="contact-content">
          <div className="contact-item">
            <div className="contact-icon">📱</div>
            <div className="contact-info">
              <h3 className="contact-label">手机号码</h3>
              <p className="contact-value">13234561234</p>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">✉️</div>
            <div className="contact-info">
              <h3 className="contact-label">邮箱</h3>
              <p className="contact-value">linan@example.com</p>
            </div>
          </div>

          <div className="contact-message">
            <p>欢迎随时联系我，期待与你的交流！</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact