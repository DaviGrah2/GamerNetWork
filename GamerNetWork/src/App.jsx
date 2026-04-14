import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Games from './pages/Games'

function App() {
  const [page, setPage] = useState('home')

  return (
    <div className="app-shell">
      <Header />
      <nav className="page-nav">
        <button type="button" className={page === 'home' ? 'active' : ''} onClick={() => setPage('home')}>
          Home
        </button>
        <button type="button" className={page === 'games' ? 'active' : ''} onClick={() => setPage('games')}>
          Jogos
        </button>
      </nav>

      <main>
        {page === 'home' ? <Home /> : <Games />}
      </main>

      <Footer />
    </div>
  )
}

export default App
