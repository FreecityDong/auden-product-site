import Reveal from '../components/Reveal'

function ProblemPage() {
  return (
    <section className="section-shell problem-section page-route">
      <Reveal className="section-heading">
        <h2>沟通困难往往发生在需要马上表达的时候</h2>
        <p>Auden 聚焦主动表达，不把问题简化成语音转文字。用户需要的是在真实场景里更快选中并说出意图。</p>
      </Reveal>
      <div className="problem-layout">
        <Reveal as="article" className="problem-story">
          <h3>典型断点</h3>
          <p>在餐厅、医院、交通和购物场景中，陌生人通常不懂手语。用户转向打字时，对话节奏被打断，紧急求助也会变慢。</p>
        </Reveal>
        <Reveal className="problem-list">
          <div>
            <strong>表达效率低</strong>
            <span>打字可以兜底，但不适合排队、问诊和路边求助等即时场景。</span>
          </div>
          <div>
            <strong>现有工具偏接收</strong>
            <span>很多工具帮助用户理解别人说什么，却难以帮助用户快速主动说出需求。</span>
          </div>
          <div>
            <strong>用户差异大</strong>
            <span>不同人的发声能力、手语能力和设备熟悉度不同，单一输入方式不稳定。</span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default ProblemPage
