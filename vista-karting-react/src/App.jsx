import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Info from './pages/Info'
import Register from './pages/Register'
import ThankYou from './pages/ThankYou'
import Poules from './pages/Poules'
import Poules2 from './pages/Poules2'
import Poules3 from './pages/Poules3'
import Contact from './pages/Contact'

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/info" element={<Info />} />
        <Route path="/inschrijven" element={<Register />} />
        <Route path="/bedankt" element={<ThankYou />} />
        <Route path="/poules" element={<Poules />} />
        <Route path="/poules/dag2" element={<Poules2 />} />
        <Route path="/poules/finale" element={<Poules3 />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  )
}
