const base = 'https://api.tvmaze.com'

async function request(path, signal) {
  const response = await fetch(base + path, { signal })
  if (response.status === 404) throw new Error('No se encontró la serie solicitada.')
  if (!response.ok) throw new Error(`TVMaze ha respondido con el código ${response.status}.`)
  return response.json()
}

function validShow(show) {
  return Number.isInteger(show?.id) && typeof show.name === 'string' && show.name.trim()
}

function unexpected() {
  throw new Error('TVMaze ha devuelto datos inesperados.')
}

export async function searchShows(query, signal) {
  const results = await request('/search/shows?q=' + encodeURIComponent(query), signal)
  if (!Array.isArray(results) || !results.every(item => validShow(item?.show))) unexpected()
  return results.map(item => item.show)
}

export async function getShow(id, signal) {
  const show = await request('/shows/' + id, signal)
  if (!validShow(show) || String(show.id) !== id) unexpected()
  return show
}

export async function getEpisodes(id, signal) {
  const episodes = await request('/shows/' + id + '/episodes', signal)
  if (!Array.isArray(episodes) || !episodes.every(ep => Number.isInteger(ep?.id))) unexpected()
  return episodes
}
