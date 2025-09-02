import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import { Toaster } from 'react-hot-toast'

const Layout = () => {
  return (
    <div className="flex flex-col justify-between min-h-dvh">
      <Header />

      <main className="px-4">
        <Outlet />
      </main>

      <Footer />

      <Toaster position="bottom-right" />
    </div>
  )
}
export default Layout
