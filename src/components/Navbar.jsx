import { AppBar, Button } from '@mui/material'
import LiveTvRounded from '@mui/icons-material/LiveTvRounded'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <AppBar position="static" elevation={0} sx={{ bgcolor: '#193986' }}>
      <nav className="container">
        <Link className="brand" to="/"><LiveTvRounded /> TVMaze Series Finder</Link>
        <Button color="inherit" component={Link} to="/">Inicio</Button>
      </nav>
    </AppBar>
  )
}
