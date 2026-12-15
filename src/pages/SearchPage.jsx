import { useRef, useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Alert, Button, Grid, Paper, TextField } from '@mui/material'
import SearchRounded from '@mui/icons-material/SearchRounded'
import CloseRounded from '@mui/icons-material/CloseRounded'
import ShowCard from '../components/ShowCard'
import RequestStatus from '../components/RequestStatus'
import useTvMaze from '../hooks/useTvMaze'
import { searchShows } from '../services/tvmazeApi'

export default function SearchPage() {
  const [params, setParams] = useSearchParams()
  // El efecto de useTvMaze busca batman al entrar. Una consulta vacía indica Limpiar.
  const query = (params.get('q') ?? 'batman').trim()
  const request = useTvMaze(searchShows, query)
  const input = useRef(null)
  const [text, setText] = useState(query)
  const [invalid, setInvalid] = useState(false)

  // También sincronizamos el campo al navegar con las flechas del navegador.
  useEffect(() => {
    setText(query)
    setInvalid(false)
  }, [query])

  function submit(event) {
    event.preventDefault()
    const term = text.trim()
    if (!term) {
      setInvalid(true)
      input.current.focus()
      return
    }
    setText(term)
    if (term === query) request.retry()
    else setParams({ q: term })
  }

  function clearSearch() {
    setText('')
    setInvalid(false)
    if (query) setParams({ q: '' })
    input.current.focus()
  }

  return (
    <>
      <Paper className="panel search">
        <h1>Buscador de Series y Televisión</h1>
        <form onSubmit={submit} role="search">
          <TextField fullWidth label="Nombre de la serie" inputRef={input} value={text}
            onChange={event => { setText(event.target.value); setInvalid(false) }}
            error={invalid} helperText={invalid && 'Escribe el nombre de una serie.'} />
          <Button type="submit" variant="contained" startIcon={<SearchRounded />}>Buscar</Button>
          <Button type="button" variant="outlined" startIcon={<CloseRounded />} onClick={clearSearch}>Limpiar</Button>
        </form>
      </Paper>
      <RequestStatus request={request} label="Buscando series…" />
      {request.data?.length === 0 && <Alert severity="info">No hay resultados para «{query}». Prueba otro título.</Alert>}
      {request.data?.length > 0 && (
        <>
          <p role="status" className="results">{request.data.length} {request.data.length === 1 ? 'resultado' : 'resultados'} para «{query}»</p>
          <Grid container spacing={2.5}>
            {request.data.map(show => (
              <Grid key={show.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                <ShowCard show={show} />
              </Grid>
            ))}
          </Grid>
        </>
      )}
    </>
  )
}
