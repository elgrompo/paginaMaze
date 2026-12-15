import { Chip } from '@mui/material'
import StarRounded from '@mui/icons-material/StarRounded'

export function field(value) {
  return typeof value === 'string' && value.trim() ? value : 'Sin información'
}

export default function ShowInfo({ show }) {
  const score = show.rating?.average
  const genres = Array.isArray(show.genres)
    ? show.genres.filter(g => typeof g === 'string' && g.trim()) : []
  return (
    <>
      <div className="badges">
        <Chip size="small" variant="outlined" color="primary" label={field(show.type)} />
        <span className="rating"><StarRounded fontSize="small" />
          {Number.isFinite(score) ? score.toFixed(1) : 'Sin valorar'}
        </span>
      </div>
      <p className="genres"><strong>Géneros</strong> · {genres.join(', ') || 'Sin especificar'}</p>
    </>
  )
}
