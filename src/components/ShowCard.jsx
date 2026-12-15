import { Button, Card } from '@mui/material'
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded'
import { useNavigate, useLocation } from 'react-router-dom'
import Poster from './Poster'
import ShowInfo from './ShowInfo'

export default function ShowCard({ show }) {
  const navigate = useNavigate()
  const location = useLocation()

  // Guardamos la consulta para que Volver recupere el mismo catálogo.
  function openDetail() {
    navigate('/serie/' + show.id, { state: { search: location.search } })
  }

  return (
    <Card component="article" className="show panel">
      <Poster show={show} />
      <div className="card-body">
        <h2>{show.name}</h2>
        <ShowInfo show={show} />
        <Button variant="contained" endIcon={<ArrowForwardRounded />} onClick={openDetail}>
          Ver detalle
        </Button>
      </div>
    </Card>
  )
}
