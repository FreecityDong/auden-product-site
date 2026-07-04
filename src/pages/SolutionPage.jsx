import Reveal from '../components/Reveal'
import { capabilities } from '../data/siteContent'

function SolutionPage() {
  return (
    <section className="section-shell solution-section page-route">
      <Reveal className="section-heading">
        <h2>先判断场景，再帮用户快速选句</h2>
        <p>系统把开放式表达变成当前场景下的有限候选，再用个体化音类和指环操作完成确认。</p>
      </Reveal>
      <div className="capability-grid">
        {capabilities.map((item) => (
          <Reveal
            as="article"
            className={`capability-card ${item.featured ? 'accent' : ''} ${item.type === 'flow' ? 'image-card' : ''}`}
            key={item.title || item.type}
          >
            {item.type === 'flow' ? (
              <div className="mini-flow" aria-label="Auden 核心流程">
                {item.steps.map((step) => <span key={step}>{step}</span>)}
              </div>
            ) : (
              <>
                <span className="card-index">{item.label}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default SolutionPage
