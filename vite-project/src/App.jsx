import { useEffect, useState } from 'react'
import './App.css'

const CAT_ENDPOINT_RANDOM_FACT = 'https://catfact.ninja/fact'
const CAT_PREFIX_IMAGE_URL = 'https://cataas.com'

export default function App() {
  const [fact, setFact] = useState('')
  const [imageUrl, setImageUrl] = useState('')

  // Efecto para recuperar la cita
  useEffect(() => {
    fetch(CAT_ENDPOINT_RANDOM_FACT)
      .then(res => res.json())
      .then(data => {
        const { fact } = data
        setFact(fact)
      })
  }, [])

  // Efecto para recuperar la imagen
  useEffect(() => {
    if (!fact) return // Solo ejecutar si hay un fact

    const threeFirstWords = fact.split(' ', 3).join(' ')
    console.log('First three words:', threeFirstWords)

    // Para la API de cataas, usamos la URL directamente
    setImageUrl(`/cat/says/${threeFirstWords}?size=50&color=red`)
  }, [fact])

  return (
    <main>
      <h1>App de gatitos</h1>
      {fact && <p>{fact}</p>}
      {imageUrl && (
        <img 
          src={`${CAT_PREFIX_IMAGE_URL}${imageUrl}`}
          alt={`Image generated using the first three words for ${fact}`}
        />
      )}
    </main>
  )
}