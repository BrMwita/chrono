
import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Dashboard from './components/layout/Dashboard.jsx'
import TimeTravelKitchen from './components/TimeTravelKitchen/index.jsx'
import SoundCanvas from './components/SoundCanvas/index.jsx'
import PetPlant from './components/PetPlant/index.jsx'

function App() {
  return (
    <Router>
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#1e293b',
            color: '#f8fafc',
            border: '1px solid #334155',
          },
        }}
      />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/kitchen" element={<TimeTravelKitchen />} />
        <Route path="/sound" element={<SoundCanvas />} />
        <Route path="/plant" element={<PetPlant />} />
      </Routes>
    </Router>
  )
}

export default App
