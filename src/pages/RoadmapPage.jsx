import Reveal from '../components/Reveal'
import { roadmap } from '../data/siteContent'

function RoadmapPage() {
  return (
    <section className="section-shell roadmap-section page-route">
      <Reveal className="section-heading">
        <h2>开发计划以可验证闭环为核心</h2>
        <p>第一阶段先完成手机与指环主链路，之后再逐步增强眼镜端采集和显示能力。</p>
      </Reveal>
      <div className="roadmap">
        {roadmap.map((item) => (
          <Reveal as="article" className="roadmap-item" key={item.title}>
            <time>{item.time}</time>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default RoadmapPage
