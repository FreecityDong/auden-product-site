import Reveal from '../components/Reveal'

function ImpactPage() {
  return (
    <section className="section-shell impact-section page-route">
      <Reveal className="section-heading">
        <h2>先服务高频公共沟通，再扩展长期场景</h2>
        <p>目标不是替代手语或人工协助，而是补上陌生人面对面沟通中的主动表达缺口。</p>
      </Reveal>
      <div className="impact-grid">
        <Reveal as="article" className="impact-card">
          <h3>目标用户</h3>
          <p>聋人、听障及聋哑用户，尤其是需要在公共服务场景中快速主动表达的人群。</p>
        </Reveal>
        <Reveal as="article" className="impact-card">
          <h3>落地场景</h3>
          <p>餐饮点单、医院导诊、交通问路、购物咨询、紧急求助。</p>
        </Reveal>
        <Reveal as="article" className="impact-card">
          <h3>价值假设</h3>
          <p>通过场景约束和低负担确认，减少打字等待和误解风险。具体效果需要用户测试验证。</p>
        </Reveal>
      </div>
    </section>
  )
}

export default ImpactPage
