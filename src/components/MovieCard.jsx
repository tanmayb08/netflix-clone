'use client'

import { useState } from 'react'
import { Play, Plus, ThumbsUp, Volume2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'

export default function MovieCard({ movie, onSelect, showProgress = false }) {
  const [isHovered, setIsHovered] = useState(false)
  const router = useRouter()

  const handlePlay = (e) => {
    e.stopPropagation()
    router.push(`/watch/${movie.id}`)
  }

  return (
    <div
      className="flex-none w-64 group cursor-pointer transform transition-all duration-300 hover:scale-105"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onSelect(movie)}
    >
      <div className="relative">
        <img
          src={movie.image}
          alt={movie.title}
          className="w-full h-36 object-cover rounded-md"
        />
        
        {/* Hover overlay */}
        <div className={`absolute inset-0 bg-black/80 rounded-md flex flex-col justify-between p-4 transition-opacity duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}>
          <div>
            <div className="flex space-x-2 mb-3">
              <Button size="icon" variant="secondary" className="h-8 w-8 bg-white/20 hover:bg-white/30" onClick={handlePlay}>
                <Play className="h-4 w-4 text-white" />
              </Button>
              <Button size="icon" variant="secondary" className="h-8 w-8 bg-white/20 hover:bg-white/30">
                <Plus className="h-4 w-4 text-white" />
              </Button>
              <Button size="icon" variant="secondary" className="h-8 w-8 bg-white/20 hover:bg-white/30">
                <ThumbsUp className="h-4 w-4 text-white" />
              </Button>
              <Button size="icon" variant="secondary" className="h-8 w-8 bg-white/20 hover:bg-white/30 ml-auto">
                <Volume2 className="h-4 w-4 text-white" />
              </Button>
            </div>
            
            <div className="space-y-1">
              <div className="flex items-center space-x-2 text-xs text-gray-300">
                <span className="text-green-500 font-semibold">98% Match</span>
                <span>{movie.year}</span>
                <span className="border border-gray-500 px-1">HD</span>
              </div>
              <div className="text-xs text-gray-300">
                {movie.genre || 'Action • Drama • Thriller'}
              </div>
            </div>
          </div>
          
          <div>
            <p className="text-xs text-gray-300 line-clamp-2">
              {movie.description}
            </p>
          </div>
        </div>
        
        {/* Progress bar for continue watching */}
        {showProgress && movie.progress && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-600 rounded-b-md">
            <div
              className="h-full bg-red-600 rounded-b-md transition-all duration-300"
              style={{ width: `${movie.progress}%` }}
            />
          </div>
        )}
      </div>
      
      <div className="mt-2">
        <h3 className="text-white text-sm font-medium">{movie.title}</h3>
        <p className="text-gray-400 text-xs">{movie.year}</p>
      </div>
    </div>
  )
}
