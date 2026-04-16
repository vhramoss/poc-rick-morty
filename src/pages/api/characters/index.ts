import type { NextApiRequest, NextApiResponse } from 'next'
import axios from 'axios'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { name, page = '1' } = req.query

  try {
    const response = await axios.get(
      'https://rickandmortyapi.com/api/character',
      {
        params: {
          name,
          page
        }
      }
    )

    const data = response.data

    const results = data.results.map((character: any) => ({
      id: character.id,
      name: character.name,
      status: character.status,
      species: character.species,
      image: character.image
    }))

    res.status(200).json({
      info: data.info,
      results
    })
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar personagens' })
  }
}