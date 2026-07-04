import { useState } from 'react'
import Reveal from '../components/Reveal'
import { demos } from '../data/siteContent'

function DemoPage() {
  const [activeKey, setActiveKey] = useState('restaurant')
  const activeDemo = demos[activeKey]

  return (
    <section className="section-shell demo-section page-route">
      <Reveal className="section-heading">
        <h2>从场景到播报的可演示闭环</h2>
        <p>第一版 Demo 重点验证主流程，而不是一次性完成所有硬件小型化。</p>
      </Reveal>
      <Reveal className="demo-panel">
        <div className="demo-tabs" role="tablist" aria-label="场景演示切换">
          {Object.entries(demos).map(([key, demo]) => (
            <button
              key={key}
              className={`tab-button ${activeKey === key ? 'active' : ''}`}
              type="button"
              role="tab"
              aria-selected={activeKey === key}
              onClick={() => setActiveKey(key)}
            >
              {demo.label}
            </button>
          ))}
        </div>
        <div className="demo-content">
          <div className="demo-screen" aria-live="polite">
            <span className="screen-label">候选表达</span>
            <h3>{activeDemo.title}</h3>
            <div className="option-stack">
              {activeDemo.options.map((option) => (
                <div className="option-item" key={option}>
                  {option}
                </div>
              ))}
            </div>
          </div>
          <div className="demo-explain">
            <h3>{activeDemo.summary}</h3>
            <p>{activeDemo.body}</p>
            <div className="ring-controls" aria-label="指环操作示例">
              <span>单击确认</span>
              <span>双击切换</span>
              <span>长按返回</span>
              <span>连续点击求助</span>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

export default DemoPage
