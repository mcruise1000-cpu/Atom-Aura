import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import ComprehensiveLanding from './pages/ComprehensiveLanding'
import ComprehensiveServices from './pages/ComprehensiveServices'
import EnhancedContact from './pages/EnhancedContact'
import './App.css'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white text-black flex flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<ComprehensiveLanding />} />
            <Route path="/services" element={<ComprehensiveServices />} />
            <Route path="/contact" element={<EnhancedContact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
