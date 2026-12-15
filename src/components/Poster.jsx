import { useState } from 'react'
import MovieOutlined from '@mui/icons-material/MovieOutlined'

export default function Poster({ show }) {
  const [failed, setFailed] = useState(false)
  const src = show.image?.medium || show.image?.original
  if (failed || typeof src !== 'string' || !src.startsWith('https://')) {
    return <div className="poster missing"><MovieOutlined fontSize="large" />Sin portada</div>
  }
  return <img className="poster" src={src} alt={`Portada de ${show.name}`} onError={() => setFailed(true)} />
}
