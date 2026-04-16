import type { NextApiRequest, NextApiResponse } from 'next'
import axios from 'axios'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { id } = req.query

  try {
    const response = await axios.get(
      `https://rickandmortyapi.com/api/character/${id}`
    )

    const character = response.data

    res.status(200).json({
      id: character.id,
      name: character.name,
      status: character.status,
      species: character.species,
      gender: character.gender,
      image: character.image,
      origin: character.origin?.name,
      location: character.location?.name
    })
  } catch (error) {
    res.status(404).json({ message: 'Personagem não encontrado' })
  }
}
