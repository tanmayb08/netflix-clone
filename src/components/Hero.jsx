'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Play, Info, ChevronLeft, ChevronRight } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function Hero({ movies }) {
  const router = useRouter()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isHovered, setIsHovered] = useState(false)

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % movies.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + movies.length) % movies.length)
  }

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  const handlePlay = () => {
    router.push(`/watch/${movies[currentSlide].id}`)
  }

  useEffect(() => {
    if (!isHovered && movies.length > 0) {
      const interval = setInterval(() => {
        nextSlide()
      }, 3000) // Auto-advance every 3 seconds

      return () => clearInterval(interval)
    }
  }, [movies.length])

  if (!movies || movies.length === 0) {
    return null
  }

  const currentMovie = movies[currentSlide]

  return (
    <div 
      className="relative h-screen"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="absolute inset-0">
        <img
          src={currentMovie.image}
          alt={currentMovie.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      </div>
      
      {/* Navigation Buttons */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute left-8 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 rounded-full text-white z-10 opacity-0 hover:opacity-100 transition-opacity"
        onClick={prevSlide}
      >
        <ChevronLeft className="h-6 w-6" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="absolute right-8 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 rounded-full text-white z-10 opacity-0 hover:opacity-100 transition-opacity"
        onClick={nextSlide}
      >
        <ChevronRight className="h-6 w-6" />
      </Button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 right-8 flex space-x-2 z-10">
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
      <div className="absolute top-8 right-8 bg-black/50 px-3 py-1 rounded-full text-white text-sm z-10">
        {currentSlide + 1} / {movies.length}
      </div>
      
      <div className="relative z-10 h-full flex flex-col justify-end p-8 pb-32">
        <div className="max-w-2xl">
          <div className="flex items-center space-x-2 mb-4">
            <span className="bg-red-600 text-white text-xs px-2 py-1 rounded">FEATURED</span>
            <span className="text-green-500 text-sm font-semibold">98% Match</span>
            <span className="text-white text-sm">{currentMovie.year}</span>
            <span className="text-white text-sm">⭐ {currentMovie.rating}</span>
            <span className="text-white text-sm">HD</span>
          </div>
          <h1 className="text-white text-5xl md:text-6xl font-bold mb-4">{currentMovie.title}</h1>
          <div className="flex items-center space-x-4 mb-4">
            <span className="text-white text-sm">{currentMovie.year}</span>
            <span className="text-white text-sm">•</span>
            <span className="text-white text-sm">⭐ {currentMovie.rating}</span>
            <span className="text-white text-sm">•</span>
            <span className="text-white text-sm">HD</span>
            <span className="text-white text-sm">•</span>
            <span className="text-green-500 text-sm font-semibold">98% Match</span>
          </div>
          <p className="text-white text-lg mb-6 line-clamp-3">{currentMovie.description}</p>
          <div className="flex space-x-4">
            <Button size="lg" className="bg-white text-black hover:bg-gray-200 flex items-center" onClick={handlePlay}>
              <Play className="mr-2 h-5 w-5" />
              Play
            </Button>
            <Button size="lg" variant="secondary" className="bg-gray-600/80 text-white hover:bg-gray-700/80 flex items-center">
              <Info className="mr-2 h-5 w-5" />
              More Info
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
