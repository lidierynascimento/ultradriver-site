import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Grupos from './pages/Grupos'
import Passageiros from './pages/Passageiros'
import OndeEstamos from './pages/OndeEstamos'
import Pagina04 from './pages/Pagina04'
import TermosDeUso from './pages/TermosDeUso'
import PoliticaDePrivacidade from './pages/PoliticaDePrivacidade'
import PartnerRegistration from './pages/PartnerRegistration'

function SiteRoutes() {
  const location = useLocation()
  const isRegistration = location.pathname === '/parceiros/cadastro'
  const background = isRegistration ? location.state?.backgroundLocation : null

  return (
    <>
      <Header />
      <main>
        <Routes location={background || location}>
          <Route path="/" element={<Home />} />
          <Route path="/onde-estamos" element={<OndeEstamos />} />
          <Route path="/passageiros" element={<Passageiros />} />
          <Route path="/grupos" element={<Grupos />} />
          <Route path="/suporte/termos-de-uso" element={<TermosDeUso />} />
          <Route path="/suporte/politica-de-privacidade" element={<PoliticaDePrivacidade />} />
          <Route path="/pagina-04" element={<Pagina04 />} />
          <Route path="/parceiros/cadastro" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      {isRegistration && <PartnerRegistration />}
    </>
  )
}

function App() {
  return <BrowserRouter><SiteRoutes /></BrowserRouter>
}

export default App
