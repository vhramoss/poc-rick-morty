import { useRouter } from 'next/router'
import axios from 'axios'
import { useEffect, useState } from 'react'

type CharacterDetail = {
  id: number
  name: string
  status: string
  species: string
  gender: string
  image: string
  origin: string
  location: string
}

export default function CharacterDetailPage() {
  const router = useRouter()
  const { id } = router.query

  const [character, setCharacter] = useState<CharacterDetail | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) return

    axios.get(`/api/characters/${id}`).then((response) => {
      setCharacter(response.data)
      setLoading(false)
    })
  }, [id])

  if (loading) {
    return <p>Carregando...</p>
  }

  if (!character) {
    return <p>Personagem não encontrado</p>
  }

  return (
    <div style={{ padding: 16 }}>
      <button onClick={() => router.back()}>⬅ Voltar</button>

      <h1>{character.name}</h1>

      <img src={character.image} alt={character.name} width={200} />

      <p>Status: {character.status}</p>
      <p>Espécie: {character.species}</p>
      <p>Gênero: {character.gender}</p>
      <p>Origem: {character.origin}</p>
      <p>Localização atual: {character.location}</p>
    </div>
  )
}