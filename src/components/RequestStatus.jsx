import { Alert, Button, CircularProgress } from '@mui/material'

export default function RequestStatus({ request, label }) {
  if (request.loading) {
    return <div className="loading" role="status"><CircularProgress size={26} />{label}</div>
  }
  if (request.error) {
    return (
      <Alert severity="error" action={<Button color="inherit" onClick={request.retry}>Reintentar</Button>}>
        {request.error}
      </Alert>
    )
  }
  return null
}
