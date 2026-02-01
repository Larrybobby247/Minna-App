import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProductPage from './pages/ProductPage'

const App = () => {
  return (
    <Router>
      <div className='app'>
        <Navbar />
        <div className='mt-25'></div>
        <Routes >
          <Route path="/" element={<Home />} />
          <Route path="/products/:name" element={<ProductPage />}/>
        </Routes>

        <Footer />
      </div>
    </Router>
  )
}

export default App
