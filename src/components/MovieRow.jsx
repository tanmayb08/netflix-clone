'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import MovieCard from './MovieCard'

export default function MovieRow({ category, movies, onMovieSelect }) {
  const scrollContainer = (direction) => {
    const container = document.getElementById(`row-${category.replace(/\s+/g, '-')}`)
    if (container) {
      const scrollAmount = 300
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      })
    }
  }

  const showProgress = category === 'Continue Watching'

  return (
    <div className="mb-8">
      <h2 className="text-white text-xl font-semibold mb-4 px-4">{category}</h2>
      <div className="relative group">
        <Button
          variant="ghost"
          size="icon"
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={() => scrollContainer('left')}
        >
          <ChevronLeft className="h-6 w-6" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={() => scrollContainer('right')}
        >
          <ChevronRight className="h-6 w-6" />
        </Button>
        <div
          id={`row-${category.replace(/\s+/g, '-')}`}
          className="flex space-x-4 overflow-x-auto scrollbar-hide px-4 pb-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onSelect={onMovieSelect}
              showProgress={showProgress}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
