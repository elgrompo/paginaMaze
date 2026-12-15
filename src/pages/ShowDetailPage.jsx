import { useEffect } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { Button, Paper } from '@mui/material'
import ArrowBackRounded from '@mui/icons-material/ArrowBackRounded'
import Poster from '../components/Poster'
import ShowInfo, { field } from '../components/ShowInfo'
import RequestStatus from '../components/RequestStatus'
import useTvMaze from '../hooks/useTvMaze'
import { getEpisodes, getShow } from '../services/tvmazeApi'
import NotFoundPage from './NotFoundPage'

// Extraemos solo texto del documento aislado. React lo muestra como texto plano.
function synopsis(html) {
  if (typeof html !== 'string') return 'Sin sinopsis disponible.'
  const doc = new DOMParser().parseFromString(html, 'text/html')
  doc.querySelectorAll('script, style').forEach(node => node.remove())
  return doc.body.textContent.trim() || 'Sin sinopsis disponible.'
}

function Episodes({ request }) {
  return (
    <section className="episodes">
      <h2>Episodios {request.data && <small>({request.data.length})</small>}</h2>
      <RequestStatus request={request} label="Cargando episodios…" />
      {request.data?.length === 0 && <p>No hay episodios disponibles.</p>}
      <ol>
        {request.data?.map(ep => (
          <li key={ep.id}>
            <strong>T{Number.isInteger(ep.season) ? ep.season : '–'} · E{Number.isInteger(ep.number) ? ep.number : '–'}</strong>
            {field(ep.name)}
          </li>
        ))}
      </ol>
    </section>
  )
}

export default function ShowDetailPage() {
  const { id } = useParams()
  const { state } = useLocation()
  const validId = /^[1-9]\d*$/.test(id) ? id : null
  // Las dos peticiones son independientes para conservar la ficha si fallan los episodios.
  const details = useTvMaze(getShow, validId)
  const episodes = useTvMaze(getEpisodes, validId)
  const show = details.data
  useEffect(() => { window.scrollTo(0, 0) }, [id])
  if (!validId) return <NotFoundPage />

  return (
    <>
      <Button component={Link} to={'/' + (state?.search || '')} replace variant="outlined"
        startIcon={<ArrowBackRounded />} sx={{ mb: 2 }}>Volver al buscador</Button>
      <RequestStatus request={details} label="Cargando serie…" />
      {show && (
        <Paper component="article" className="panel detail">
          <Poster show={show} />
          <div>
            <h1>{show.name}</h1>
            <ShowInfo show={show} />
            <p><strong>Idioma</strong> · {field(show.language)}　<strong>Estado</strong> · {field(show.status)}</p>
            <p className="summary">{synopsis(show.summary)}</p>
            <Episodes request={episodes} />
          </div>
        </Paper>
      )}
    </>
  )
}
