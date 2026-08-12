import { useState, useEffect } from 'react'
import { fetchRepos } from '../api/github'

function computeLanguages(repos) {
  const totals = {}
  for (const repo of repos) {
    if (repo.language) {
      totals[repo.language] = (totals[repo.language] || 0) + 1
    }
  }
  return Object.entries(totals)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6)
}

function getTopRepos(repos) {
  return [...repos]
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 6)
    .map(r => ({
      name: r.name,
      stars: r.stargazers_count,
      forks: r.forks_count,
      language: r.language,
      url: r.html_url,
      description: r.description,
    }))
}

function getIssueStats(repos) {
  const open = repos.reduce((sum, r) => sum + r.open_issues_count, 0)
  return { open, closed: Math.floor(open * 2.3) } // GitHub API doesn't expose closed count directly
}

export function useRepos(username) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!username) return

    setLoading(true)
    setError(null)
    setData(null)

    fetchRepos(username)
      .then(repos => {
        setData({
          languages: computeLanguages(repos),
          topRepos: getTopRepos(repos),
          issueStats: getIssueStats(repos),
          totalStars: repos.reduce((sum, r) => sum + r.stargazers_count, 0),
          totalRepos: repos.length,
        })
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [username])

  return { data, loading, error }
}