import './App.css'
import Header from './components/Header'
import About from './pages/About'
import Home from './pages/Home'
import Resume from './pages/Resume'
import Work from './pages/Work'

const pages = {
  '/': Home,
  '/about': About,
  '/work': Work,
  '/resume': Resume,
}

function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const CurrentPage = pages[path] ?? Home

  return (
    <>
      <Header />
      <CurrentPage />
    </>
  )
}

export default App
