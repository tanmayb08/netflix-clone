'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import Navbar from '@/components/Navbar'
import { Button } from '@/components/ui/button'
import { Play, Plus, ThumbsUp, Share2, Download } from 'lucide-react'

const movies = [
  {
    id: 1,
    title: "Stranger Things",
    description: "When a young boy disappears, his mother, a police chief and his friends must confront terrifying supernatural forces in order to get him back.",
    image: "https://picsum.photos/seed/stranger-things/1280/720.jpg",
    videoUrl: "https://youtu.be/PssKpzB0Ah0?si=bWkWRqkrYhtxcCA-",
    category: "Trending Now",
    rating: 4.8,
    year: 2022,
    duration: "51m",
    genre: "Sci-Fi, Horror, Drama",
    cast: ["Millie Bobby Brown", "Finn Wolfhard", "David Harbour"],
    director: "The Duffer Brothers"
  },
  {
    id: 2,
    title: "The Crown",
    description: "Follows the political rivalries and romance of Queen Elizabeth II's reign and the events that shaped the second half of the 20th century.",
    image: "https://picsum.photos/seed/the-crown/1280/720.jpg",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    category: "Continue Watching",
    rating: 4.6,
    year: 2022,
    duration: "58m",
    genre: "Drama, History",
    cast: ["Claire Foy", "Matt Smith", "Olivia Colman"],
    director: "Peter Morgan"
  },
  {
    id: 3,
    title: "Breaking Bad",
    description: "A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine.",
    image: "https://picsum.photos/seed/breaking-bad/1280/720.jpg",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    category: "Top Rated",
    rating: 4.9,
    year: 2013,
    duration: "47m",
    genre: "Crime, Drama, Thriller",
    cast: ["Bryan Cranston", "Aaron Paul", "Anna Gunn"],
    director: "Vince Gilligan"
  }
]

export default function MoviePage() {
  const params = useParams()
  const [movie, setMovie] = useState(null)
  const [user, setUser] = useState(null)

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
    }

    getUser()

    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user || null)
    })

    return () => {
      authListener.subscription.unsubscribe()
    }
  }, [])

  useEffect(() => {
    const movieId = parseInt(params.id)
    const foundMovie = movies.find(m => m.id === movieId)
    setMovie(foundMovie)
  }, [params.id])

  if (!movie) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white">Movie not found</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative h-96">
        <div className="absolute inset-0">
          <img
            src={movie.image}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        </div>
        
        <div className="relative z-10 h-full flex items-end p-8">
          <div className="max-w-2xl">
            <h1 className="text-white text-5xl font-bold mb-4">{movie.title}</h1>
            <div className="flex items-center space-x-4 mb-4">
              <span className="text-white text-sm">{movie.year}</span>
              <span className="text-white text-sm">•</span>
              <span className="text-white text-sm">{movie.duration}</span>
              <span className="text-white text-sm">•</span>
              <span className="text-white text-sm">⭐ {movie.rating}</span>
              <span className="text-white text-sm">•</span>
              <span className="text-green-500 text-sm font-semibold">98% Match</span>
            </div>
            <div className="flex space-x-4">
              <Button size="lg" className="bg-white text-black hover:bg-gray-200">
                <Play className="mr-2 h-5 w-5" />
                Play
              </Button>
              <Button size="lg" variant="secondary" className="bg-gray-600/80 text-white hover:bg-gray-700/80">
                <Download className="mr-2 h-5 w-5" />
                Download
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="px-8 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="mb-8">
                <h2 className="text-white text-2xl font-semibold mb-4">About {movie.title}</h2>
                <p className="text-gray-300 text-lg leading-relaxed">{movie.description}</p>
              </div>

              <div className="mb-8">
                <h3 className="text-white text-xl font-semibold mb-4">Cast & Crew</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-gray-400 text-sm">Starring</p>
                    <p className="text-white">{movie.cast.join(', ')}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Director</p>
                    <p className="text-white">{movie.director}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Genre</p>
                    <p className="text-white">{movie.genre}</p>
                  </div>
                </div>
              </div>

              {/* Video Player */}
              <div className="mb-8">
                <h3 className="text-white text-xl font-semibold mb-4">Trailer</h3>
                <div className="aspect-video">
                  <iframe
                    src={movie.videoUrl}
                    title={`${movie.title} Trailer`}
                    className="w-full h-full rounded-lg"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div>
              <div className="glass-dark rounded-lg p-6">
                <h3 className="text-white text-lg font-semibold mb-4">More Like This</h3>
                <div className="space-y-4">
                  {movies.filter(m => m.id !== movie.id).slice(0, 3).map((similarMovie) => (
                    <div key={similarMovie.id} className="flex space-x-4 cursor-pointer hover:bg-gray-800 p-2 rounded">
                      <img
                        src={similarMovie.image}
                        alt={similarMovie.title}
                        className="w-20 h-12 object-cover rounded"
                      />
                      <div>
                        <h4 className="text-white text-sm font-medium">{similarMovie.title}</h4>
                        <p className="text-gray-400 text-xs">{similarMovie.year} • {similarMovie.duration}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-dark rounded-lg p-6 mt-6">
                <h3 className="text-white text-lg font-semibold mb-4">Actions</h3>
                <div className="space-y-3">
                  <Button variant="ghost" className="w-full justify-start text-white hover:bg-gray-800">
                    <Plus className="mr-2 h-4 w-4" />
                    Add to My List
                  </Button>
                  <Button variant="ghost" className="w-full justify-start text-white hover:bg-gray-800">
                    <ThumbsUp className="mr-2 h-4 w-4" />
                    Like
                  </Button>
                  <Button variant="ghost" className="w-full justify-start text-white hover:bg-gray-800">
                    <Share2 className="mr-2 h-4 w-4" />
                    Share
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
