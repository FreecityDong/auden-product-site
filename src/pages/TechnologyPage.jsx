import Reveal from '../components/Reveal'
import { techNodes } from '../data/siteContent'

function TechnologyPage() {
  return (
    <section className="section-shell tech-section page-route">
      <Reveal className="section-heading">
        <h2>眼镜轻量采集，手机完成核心计算</h2>
        <p>采用分层架构降低第一版硬件风险，优先打通可验证的数据流和交互闭环。</p>
      </Reveal>
      <div className="tech-layout">
        <Reveal className="tech-map">
          {techNodes.map(([title, body]) => (
            <div className="tech-node" key={title}>
              {title}
              <span>{body}</span>
            </div>
          ))}
        </Reveal>
        <Reveal className="tech-notes">
          <article>
            <h3>输入</h3>
            <p>环境画面、短音节、指环事件、用户历史偏好。</p>
          </article>
          <article>
            <h3>处理</h3>
            <p>场景粗分类、候选模板生成、音类识别、状态机调度。</p>
          </article>
          <article>
            <h3>输出</h3>
            <p>近眼候选提示、手机界面状态、TTS 播报、紧急求助反馈。</p>
          </article>
        </Reveal>
      </div>
    </section>
  )
}

export default TechnologyPage
