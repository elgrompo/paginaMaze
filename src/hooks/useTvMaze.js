import { useState, useEffect } from 'react'

// Cada vista comparte el ciclo de carga, pero conserva sus propios datos y errores.
export default function useTvMaze(load, value) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState(null)

  useEffect(() => {
    if (!value) {
      setResult(null)
      return
    }
    const controller = new AbortController()
    const { signal } = controller
    async function run() {
      try {
        const data = await load(value, signal)
        if (!signal.aborted) setResult({ value, attempt, data })
      } catch (error) {
        if (signal.aborted) return
        const message = error instanceof TypeError || error instanceof SyntaxError
          ? 'No se ha podido leer la respuesta de TVMaze. Comprueba tu conexión.'
          : error.message
        setResult({ value, attempt, error: message })
      }
    }
    run()
    // Si cambia la búsqueda o salimos de la página, descartamos la respuesta anterior.
    return () => controller.abort()
  }, [load, value, attempt])

  const current = value && result?.value === value && result.attempt === attempt
  return {
    loading: Boolean(value && !current),
    data: current ? result.data : null,
    error: current ? result.error : null,
    retry: () => setAttempt(count => count + 1),
  }
}
