import { useState } from 'react'
import SearchBar from './components/SearchBar'
import Dashboard from './pages/Dashboard'

export default function App() {
  const [username, setUsername] = useState('')
  const [activeUsername, setActiveUsername] = useState('')
  const [loading, setLoading] = useState(false)

  function handleSearch(value) {
    setActiveUsername(value)
    setUsername(value)
  }

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white">
      <div className="max-w-6xl mx-auto px-4 py-12">

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="font-mono text-3xl font-bold text-white tracking-tight">
            dev<span className="text-violet-400">pulse</span>
          </h1>
          <p className="text-white/30 text-sm mt-2">
            github activity at a glance
          </p>
        </div>

        {/* Search */}
        <SearchBar onSearch={handleSearch} loading={loading} />

        {/* Dashboard */}
        <Dashboard username={activeUsername} />

      </div>
    </div>
  )
}