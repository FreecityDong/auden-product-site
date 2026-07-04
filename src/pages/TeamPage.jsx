import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'

function TeamPage() {
  return (
    <section className="section-shell team-section page-route">
      <Reveal className="team-card">
        <div>
          <h2>面向比赛答辩的展示入口</h2>
          <p>这个网站用于讲清 Auden 的问题、方案、技术路线和进展。后续可接入 Demo 视频、Figma 原型和测试日志。</p>
        </div>
        <Link className="button primary" to="/">回到首页</Link>
      </Reveal>
    </section>
  )
}

export default TeamPage
