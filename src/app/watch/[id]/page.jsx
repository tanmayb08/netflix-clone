'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import Navbar from '@/components/Navbar'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Volume2, Maximize2, Settings, ThumbsUp, Share2 } from 'lucide-react'

const movies = [
  {
    id: 1,
    title: "Stranger Things",
    description: "When a young boy disappears, his mother, a police chief and his friends must confront terrifying supernatural forces in order to get him back.",
    image: "https://picsum.photos/seed/stranger-things/1280/720.jpg",
    videoUrl: "https://www.youtube.com/embed/PssKpzB0Ah0?autoplay=1",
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
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1",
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
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1",
    category: "Top Rated",
    rating: 4.9,
    year: 2013,
    duration: "47m",
    genre: "Crime, Drama, Thriller",
    cast: ["Bryan Cranston", "Aaron Paul", "Anna Gunn"],
    director: "Vince Gilligan"
  },
  {
    id: 4,
    title: "The Witcher",
    description: "Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny in a turbulent world where people often prove more wicked than beasts.",
    image: "https://picsum.photos/seed/the-witcher/1280/720.jpg",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1",
    category: "TV Shows",
    rating: 4.5,
    year: 2023,
    duration: "60m",
    genre: "Fantasy, Adventure, Drama",
    cast: ["Henry Cavill", "Anya Chalotra", "Freddie Allan"],
    director: "Lauren Schmidt"
  },
  {
    id: 5,
    title: "Wednesday",
    description: "While attending Nevermore Academy, Wednesday Addams attempts to master her emerging psychic ability, thwart a killing spree and solve the mystery.",
    image: "https://picsum.photos/seed/wednesday/1280/720.jpg",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1",
    category: "TV Shows",
    rating: 4.4,
    year: 2022,
    duration: "45m",
    genre: "Comedy, Horror, Mystery",
    cast: ["Jenna Ortega", "Emma Myers", "Joy Sunday"],
    director: "Tim Burton"
  },
  {
    id: 6,
    title: "The Queen's Gambit",
    description: "Orphaned at the tender age of nine, prodigious introvert Beth Harmon discovers and masters the game of chess.",
    image: "https://picsum.photos/seed/queens-gambit/1280/720.jpg",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1",
    category: "My List",
    rating: 4.7,
    year: 2020,
    duration: "55m",
    genre: "Drama, Sport",
    cast: ["Anya Taylor-Joy", "Bill Camp", "Moses Ingram"],
    director: "Scott Frank"
  },
  {
    id: 12,
    title: "Dhurandhar",
    description: "Dhurandhar is a genre-bending, edge-of-the-seat action thriller with big stars playing iconic characters. Told with audacious swagger, the story follows a mysterious traveller as he slips into the heart of Karachi's underbelly and rises through its ranks with lethal precision, only to tear the notorious ISI-Underworld nexus apart from within.",
    image: "https://assets-in.bmscdn.com/discovery-catalog/events/et00452447-yjcwpvypmm-landscape.jpg",
    videoUrl: "https://www.youtube.com/embed/BKOVzHcjEIo?autoplay=1",
    category: "Trending Now",
    rating: 5.0,
    year: 2025,
    duration: "3hr 55m",
    genre: "Action, Crime",
    cast: ["Ranveer Singh", "Akshaye Khanna", "Sanjay Dutt"],
    director: "Aditya Dhar"
  }
]

export default function WatchPage() {
  const params = useParams()
  const router = useRouter()
  const [movie, setMovie] = useState(null)
  const [user, setUser] = useState(null)
  const [showControls, setShowControls] = useState(true)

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

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === ' ') {
        e.preventDefault()
        setShowControls(!showControls)
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [showControls])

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
      
      {/* Video Player */}
      <div className="relative h-screen">
        {/* Video Background */}
        <div className="absolute inset-0">
          <iframe
            src={movie.videoUrl}
            title={movie.title}
            className="w-full h-full"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        </div>

        {/* Video Controls Overlay */}
        <div className={`absolute inset-0 flex items-end transition-opacity duration-300 ${showControls ? 'opacity-100' : 'opacity-0'}`}>
          <div className="w-full p-8">
            {/* Top Controls */}
            <div className="flex items-center justify-between mb-4">
              <Button
                variant="ghost"
                className="text-white hover:text-gray-300"
                onClick={() => router.back()}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
              
              <div className="flex items-center space-x-4">
                <Button variant="ghost" className="text-white hover:text-gray-300">
                  <Volume2 className="h-5 w-5" />
                </Button>
                <Button variant="ghost" className="text-white hover:text-gray-300">
                  <Maximize2 className="h-5 w-5" />
                </Button>
                <Button variant="ghost" className="text-white hover:text-gray-300">
                  <Settings className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Movie Info */}
            <div className="max-w-4xl">
              <h1 className="text-white text-4xl font-bold mb-4">{movie.title}</h1>
              <div className="flex items-center space-x-4 mb-4">
                <span className="text-white text-sm">{movie.year}</span>
                <span className="text-white text-sm">•</span>
                <span className="text-white text-sm">{movie.duration}</span>
                <span className="text-white text-sm">•</span>
                <span className="text-white text-sm">⭐ {movie.rating}</span>
                <span className="text-white text-sm">•</span>
                <span className="text-green-500 text-sm font-semibold">98% Match</span>
              </div>
              <p className="text-gray-300 text-lg mb-6 line-clamp-3">{movie.description}</p>
              
              {/* Action Buttons */}
              <div className="flex space-x-4">
                <Button size="lg" className="bg-white text-black hover:bg-gray-200">
                  <Volume2 className="mr-2 h-5 w-5" />
                  Playing
                </Button>
                <Button size="lg" variant="secondary" className="bg-gray-600/80 text-white hover:bg-gray-700/80">
                  <ThumbsUp className="mr-2 h-5 w-5" />
                  Like
                </Button>
                <Button size="lg" variant="secondary" className="bg-gray-600/80 text-white hover:bg-gray-700/80">
                  <Share2 className="mr-2 h-5 w-5" />
                  Share
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Click to toggle controls */}
        <div 
          className="absolute inset-0 cursor-pointer"
          onClick={() => setShowControls(!showControls)}
        />
      </div>
    </div>
  )
}
