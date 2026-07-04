import { Link } from 'react-router-dom'
import heroImage from '../assets/auden-hero-product.png'
import Reveal from '../components/Reveal'

function HomePage() {
  return (
    <section className="hero section-shell page-route">
      <Reveal className="hero-copy">
        <p className="small-label">康莱德比赛产品展示</p>
        <h1>Auden 多模态沟通智能眼镜</h1>
        <p className="hero-subtitle">为听障与聋哑用户提供低负担表达，让公共场景沟通更快完成。</p>
        <div className="hero-actions" aria-label="首屏操作">
          <Link className="button primary" to="/solution">查看产品方案</Link>
          <Link className="button secondary" to="/technology">了解技术路线</Link>
        </div>
      </Reveal>
      <Reveal as="figure" className="hero-visual">
        <img
          src={heroImage}
          alt="Auden 智能眼镜、手机和指环控制器的产品概念图"
          width="1536"
          height="864"
        />
      </Reveal>
    </section>
  )
}

export default HomePage
