import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

const Layout = () => {
  return (
    <div className="flex flex-col justify-between min-h-dvh">
      <Header />

      <main className="px-4">
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}
export default Layout
