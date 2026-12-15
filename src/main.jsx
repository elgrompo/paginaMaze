import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { createTheme, ThemeProvider, CssBaseline } from '@mui/material'
import App from './App'
import './index.css'

const theme = createTheme({
  palette: {
    primary: { main: '#2159da' },
    background: { default: '#f4f7fc' },
    text: { primary: '#132750', secondary: '#52617c' },
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: 'Inter, "Segoe UI", Arial, sans-serif',
    button: { fontWeight: 700, letterSpacing: '0.04em', fontSize: '0.8rem' },
  },
  components: { MuiButton: { defaultProps: { disableElevation: true } } },
})

createRoot(document.getElementById('root')).render(
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><App /></BrowserRouter>
  </ThemeProvider>
)
