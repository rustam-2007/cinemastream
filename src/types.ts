export interface Show {
  id: number
  name: string
  language: string
  genres: string[]
  premiered: string | null
  rating: {
    average: number | null
  }
  image: {
    medium: string
    original: string
  } | null
  summary: string | null
}

export interface CastMember {
  person: {
    id: number
    name: string
    birthday: string | null
    gender: string | null
    image: {
      medium: string
      original: string
    } | null
  }
  character: {
    id: number
    name: string
  }
  self: boolean
  voice: boolean
}
