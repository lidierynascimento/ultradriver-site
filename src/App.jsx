import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Grupos from './pages/Grupos'
import Passageiros from './pages/Passageiros'
import Pagina04 from './pages/Pagina04'

function App() {
  return (
    <BrowserRouter>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/passageiros" element={<Passageiros />} />
          <Route path="/grupos" element={<Grupos />} />
          <Route path="/pagina-04" element={<Pagina04 />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}

export default App
