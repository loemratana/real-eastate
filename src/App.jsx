import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Layout from './components/layout/Layout';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Properties from './pages/Properties'
import PropertyDetail from './pages/PropertyDetail'
import About from './pages/About';
import Contact from './pages/Contact';

import Home from './pages/Home';
function App() {
  const [count, setCount] = useState(0)

  return (
   <BrowserRouter>
    <Routes>
         <Route path="/" element={<Layout />}>
          {/* Child Routes */}
          <Route index element={<Home/>} />
          <Route path="/properties" element={<Properties />} />
          <Route path="/property/:id" element={<PropertyDetail />} />
          <Route path="/About" element={<About />} />
          <Route path="/Contact" element={<Contact />} />

        </Route>
      </Routes>
   </BrowserRouter>
  )
}

export default App
