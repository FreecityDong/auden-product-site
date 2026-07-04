import { Outlet } from 'react-router-dom'
import Header from './Header'

function Layout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <footer className="site-footer">
        <span>Auden 康莱德比赛项目</span>
        <span>不使用宣传海报图片，首屏产品图由图像生成工具创建。</span>
      </footer>
    </>
  )
}

export default Layout
