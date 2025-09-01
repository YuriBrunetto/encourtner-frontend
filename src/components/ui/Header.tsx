const Header = () => {
  return (
    <header className="px-4">
      <div className="px-1 py-4 flex items-center justify-between border-b border-solid border-zinc-300">
        <a href="/" title="Encourtner" className="font-bold text-xl">
          Encourtner
        </a>

        <a href="/about" title="About" className="text-zinc-600 text-sm">
          About
        </a>
      </div>
    </header>
  )
}

export default Header
