import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import SearchPage from './pages/SearchPage'
import ShowDetailPage from './pages/ShowDetailPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<SearchPage />} />
          <Route path="/serie/:id" element={<ShowDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <footer>Datos e imágenes de <a href="https://www.tvmaze.com/">TVMaze</a></footer>
    </>
  )
}
