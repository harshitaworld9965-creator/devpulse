import { useState, useEffect } from 'react'
import { fetchUser } from '../api/github'

export function useGitHubUser(username) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!username) return

    setLoading(true)
    setError(null)
    setData(null)

    fetchUser(username)
      .then(setData)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [username])

  return { data, loading, error }
}