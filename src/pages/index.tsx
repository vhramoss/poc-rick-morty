import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRecoilState } from 'recoil'
import { searchState, pageState } from '../state/atoms'

import {
  Grid,
  Card,
  CardContent,
  CardMedia,
  CardActionArea,
  Typography,
  TextField,
  Button,
} from '@mui/material'

type Character = {
  id: number
  name: string
  status: string
  species: string
  image: string
}

type CharactersResponse = {
  info: {
    pages: number
  }
  results: Character[]
}

async function getCharacters(
  search: string,
  page: number
): Promise<CharactersResponse> {
  const response = await axios.get('/api/characters', {
    params: { name: search, page },
  })

  return response.data
}

export default function Home() {
  const [search, setSearch] = useRecoilState(searchState)
  const [page, setPage] = useRecoilState(pageState)

  const [characters, setCharacters] = useState<Character[]>([])
  const [totalPages, setTotalPages] = useState<number>(1)

  useEffect(() => {
    getCharacters(search, page).then((data) => {
      setCharacters(data.results)
      setTotalPages(data.info.pages)
    })
  }, [search, page])

  return (
    <div style={{ padding: 16 }}>
      <Typography variant="h4" gutterBottom>
        Personagens
      </Typography>

      {/* Busca */}
      <TextField
        label="Buscar personagem"
        variant="outlined"
        fullWidth
        margin="normal"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value)
          setPage(1)
        }}
      />

      {/* Grid de Cards */}
      <Grid container spacing={2}>
        {characters.map((character) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={character.id}>
            <Card>
              <CardActionArea
                component={Link}
                href={`/characters/${character.id}`}
              >
                <CardMedia
                  component="img"
                  height="200"
                  image={character.image}
                  alt={character.name}
                />
                <CardContent>
                  <Typography variant="h6">
                    {character.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {character.status} - {character.species}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Paginação */}
      <div style={{ marginTop: 24 }}>
        <Button
          variant="contained"
          onClick={() => setPage((p: number) => Math.max(p - 1, 1))}
          disabled={page === 1}
          sx={{ marginRight: 2 }}
        >
          Anterior
        </Button>

        <Button
          variant="contained"
          onClick={() => setPage((p: number) => Math.min(p + 1, totalPages))}
          disabled={page === totalPages}
        >
          Próxima
        </Button>
      </div>
    </div>
  )
}