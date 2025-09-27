import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import NewProduct from './pages/NewProduct'

export default function App() {
  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <header className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold">Products SPA</h1>
        <nav className="mt-2">
          <Link to="/" className="text-blue-600">Inicio</Link> {' | '}
          <Link to="/nuevo" className="text-blue-600">Añadir</Link>
        </nav>
      </header>

      <main className="max-w-4xl mx-auto mt-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/nuevo" element={<NewProduct />} />
        </Routes>
      </main>
    </div>
  )
}
