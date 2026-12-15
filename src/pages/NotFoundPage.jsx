import { Button } from '@mui/material'
import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="not-found">
      <h1>404</h1>
      <p>La página que buscas no existe.</p>
      <Button component={Link} to="/" variant="contained">Volver al inicio</Button>
    </section>
  )
}
