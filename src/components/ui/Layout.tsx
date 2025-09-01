import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <main>
      <header>my header</header>

      <Outlet />

      <footer>my footer</footer>
    </main>
  )
}
export default Layout
