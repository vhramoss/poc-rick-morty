import { render, screen, waitFor } from '@testing-library/react'
import Home from '../pages/index'
import { RecoilRoot } from 'recoil'
import axios from 'axios'

jest.mock('axios')
const mockedAxios = axios as jest.Mocked<typeof axios>

describe('Home page', () => {
  it('renders character list from API', async () => {
    mockedAxios.get.mockResolvedValueOnce({
      data: {
        info: { pages: 1 },
        results: [
          {
            id: 1,
            name: 'Rick Sanchez',
            status: 'Alive',
            species: 'Human',
            image: 'rick.png',
          },
        ],
      },
    })

    render(
      <RecoilRoot>
        <Home />
      </RecoilRoot>
    )

    await waitFor(() =>
      expect(screen.getByText('Rick Sanchez')).toBeInTheDocument()
    )
  })
})