import { useState } from 'react'
import { motion } from 'framer-motion'

export default function SearchBar({ onSearch, loading }) {
  const [value, setValue] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = value.trim()
    if (trimmed) onSearch(trimmed)
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-xl mx-auto">
      <div className="flex items-center gap-2 bg-[#13131A] border border-white/10 rounded-lg px-4 py-3 focus-within:border-violet-500/60 transition-colors">
        <span className="font-mono text-violet-400 text-sm select-none">{'>'}_</span>
        <input
          type="text"
          value={value}
          onChange={e => setValue(e.target.value)}
          placeholder="enter github username"
          disabled={loading}
          className="flex-1 bg-transparent font-mono text-sm text-white placeholder-white/20 outline-none disabled:opacity-50"
        />
        <motion.button
          type="submit"
          disabled={loading || !value.trim()}
          whileTap={{ scale: 0.95 }}
          className="px-4 py-1.5 bg-violet-600 hover:bg-violet-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-semibold rounded-md transition-colors"
        >
          {loading ? 'loading...' : 'search'}
        </motion.button>
      </div>
    </form>
  )
}