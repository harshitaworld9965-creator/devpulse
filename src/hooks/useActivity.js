import { useState, useEffect } from 'react'
import { fetchEvents } from '../api/github'

function buildCommitFrequency(events) {
  const pushEvents = events.filter(e => e.type === 'PushEvent')

  const counts = {}
  for (const event of pushEvents) {
    const date = event.created_at.slice(0, 10)
    const commits = event.payload?.commits?.length || 1  // fallback to 1 per push
    counts[date] = (counts[date] || 0) + commits
  }

  const days = []
  for (let i = 29; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    const key = date.toISOString().slice(0, 10)
    days.push({ date: key, commits: counts[key] || 0 })
  }

  return days
}

function buildHeatmap(events) {
  const pushEvents = events.filter(e => e.type === 'PushEvent')

  const counts = {}
  for (const event of pushEvents) {
    const date = event.created_at.slice(0, 10)
    const commits = event.payload?.commits?.length || 1  // fallback to 1 per push
    counts[date] = (counts[date] || 0) + commits
  }

  const days = []
  for (let i = 89; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    const key = date.toISOString().slice(0, 10)
    days.push({ date: key, count: counts[key] || 0 })
  }

  return days
}

export function useActivity(username) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!username) return

    setLoading(true)
    setError(null)
    setData(null)

    fetchEvents(username)
      .then(events => {
        setData({
          commitFrequency: buildCommitFrequency(events),
          heatmap: buildHeatmap(events),
          totalPushEvents: events.filter(e => e.type === 'PushEvent').length,
        })
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [username])

  return { data, loading, error }
}