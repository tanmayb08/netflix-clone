'use client'

import { useState, useEffect } from 'react'
import { Play, ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'

export default function Slideshow({ movies }) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const router = useRouter()

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % movies.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + movies.length) % movies.length)
  }

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  const handlePlay = (movie) => {
    router.push(`/watch/${movie.id}`)
  }

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide()
    }, 5000) // Auto-advance every 5 seconds

    return () => clearInterval(interval)
  }, [movies.length])

  if (!movies || movies.length === 0) {
    return null
  }

  const currentMovie = movies[currentSlide]

  return (
    <div className="relative w-full h-96 mb-8 overflow-hidden rounded-lg">
      {/* Slide Images */}
      <div className="relative w-full h-full">
        {movies.map((movie, index) => (
          <div
            key={movie.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={movie.image}
              alt={movie.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 rounded-full text-white z-10"
        onClick={prevSlide}
      >
        <ChevronLeft className="h-6 w-6" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 rounded-full text-white z-10"
        onClick={nextSlide}
      >
        <ChevronRight className="h-6 w-6" />
      </Button>

      {/* Slide Content */}
      <div className="absolute bottom-0 left-0 right-0 p-8 z-10">
        <div className="max-w-2xl">
          <div className="flex items-center space-x-2 mb-2">
            <span className="bg-red-600 text-white text-xs px-2 py-1 rounded">TRENDING NOW</span>
            <span className="text-green-500 text-sm font-semibold">98% Match</span>
            <span className="text-white text-sm">{currentMovie.year}</span>
            <span className="text-white text-sm">⭐ {currentMovie.rating}</span>
          </div>
          <h2 className="text-white text-3xl font-bold mb-3">{currentMovie.title}</h2>
          <p className="text-gray-300 text-sm mb-4 line-clamp-2">{currentMovie.description}</p>
          <div className="flex space-x-4">
            <Button 
              size="lg" 
              className="bg-white text-black hover:bg-gray-200"
              onClick={() => handlePlay(currentMovie)}
            >
              <Play className="mr-2 h-5 w-5" />
              Play Now
            </Button>
            <Button 
              size="lg" 
              variant="secondary" 
              className="bg-gray-600/80 text-white hover:bg-gray-700/80"
              onClick={() => router.push(`/movie/${currentMovie.id}`)}
            >
              More Info
            </Button>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-4 right-8 flex space-x-2 z-10">
        {movies.map((_, index) => (
          <button
            key={index}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'bg-white w-8' 
                : 'bg-white/50 hover:bg-white/70'
            }`}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>

      {/* Slide Counter */}
      <div className="absolute top-4 right-4 bg-black/50 px-3 py-1 rounded-full text-white text-sm z-10">
        {currentSlide + 1} / {movies.length}
      </div>
    </div>
  )
}
