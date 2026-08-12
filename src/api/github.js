// src/api/github.js

const BASE_URL = 'https://api.github.com'

const headers = import.meta.env.VITE_GITHUB_TOKEN
  ? { Authorization: `Bearer ${import.meta.env.VITE_GITHUB_TOKEN}` }
  : {}

async function request(path) {
  const res = await fetch(`${BASE_URL}${path}`, { headers })

  if (res.status === 404) throw new Error('User not found')
  if (res.status === 403) throw new Error('Rate limit exceeded — try again in a minute')
  if (!res.ok) throw new Error(`GitHub API error: ${res.status}`)

  return res.json()
}

export async function fetchUser(username) {
  return request(`/users/${username}`)
}

export async function fetchRepos(username) {
  return request(`/users/${username}/repos?per_page=100&sort=updated`)
}

export async function fetchEvents(username) {
  return request(`/users/${username}/events/public?per_page=100`)
}