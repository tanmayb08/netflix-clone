'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import MovieRow from '@/components/MovieRow'
import AuthGuard from '@/components/AuthGuard'

const movies = [
  {
    id: 1,
    title: "Stranger Things",
    description: "When a young boy disappears, his mother, a police chief and his friends must confront terrifying supernatural forces in order to get him back.",
    image: "https://4kwallpapers.com/images/wallpapers/stranger-things-1920x1080-25038.jpg",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1",
    category: "Trending Now",
    rating: 4.8,
    year: 2022
  },
  {
    id: 2,
    title: "The Crown",
    description: "Follows the political rivalries and romance of Queen Elizabeth II's reign and the events that shaped the second half of the 20th century.",
    image: "https://testkammer.com/wp-content/uploads/2018/07/crown_eliz_phil.jpg?w=300",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1",
    category: "Continue Watching",
    rating: 4.6,
    year: 2022,
    progress: 65
  },
  {
    id: 3,
    title: "Breaking Bad",
    description: "A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine.",
    image: "https://wallpapers.com/images/hd/grunge-yellow-breaking-bad-poster-bkbu0hjpevu9ouog.jpg",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1",
    category: "Top Rated",
    rating: 4.9,
    year: 2013
  },
  {
    id: 4,
    title: "The Witcher",
    description: "Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny in a turbulent world where people often prove more wicked than beasts.",
    image: "https://wallpapers.com/images/hd/the-witcher-3-wild-hunt-fmctiy6vyhh9jih5.jpg",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1",
    category: "TV Shows",
    rating: 4.5,
    year: 2023
  },
  {
    id: 5,
    title: "Wednesday",
    description: "While attending Nevermore Academy, Wednesday Addams attempts to master her emerging psychic ability, thwart a killing spree and solve the mystery.",
    image: "https://image.tmdb.org/t/p/original/10H2WvTRlCP8Yr28geYOhjGTZFS.jpg",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1",
    category: "Continue Watching",
    rating: 4.4,
    year: 2022,
    progress: 30
  },
  {
    id: 6,
    title: "The Queen's Gambit",
    description: "Orphaned at the tender age of nine, prodigious introvert Beth Harmon discovers and masters the game of chess.",
    image: "https://charlie-gray.com/wp-content/uploads/2020/11/QUEENS-GAMBIT-POSTER-3-300x169.jpg",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1",
    category: "My List",
    rating: 4.7,
    year: 2020
  },
  {
    id: 7,
    title: "The Dark Knight",
    description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests.",
    image: "https://i.pinimg.com/originals/0f/a9/af/0fa9afc141f0096e064a5ab1854b36f1.jpg",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1",
    category: "Movies",
    rating: 4.9,
    year: 2008
  },
  {
    id: 8,
    title: "Inception",
    description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    image: "https://images7.alphacoders.com/518/518783.jpg",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1",
    category: "Movies",
    rating: 4.8,
    year: 2010
  },
  {
    id: 9,
    title: "House of Cards",
    description: "A Congressman works with his equally conniving wife to exact revenge on the people who betrayed him.",
    image: "https://c4.wallpaperflare.com/wallpaper/287/437/215/house-of-cards-frank-underwood-kevin-spacey-robin-wright-wallpaper-preview.jpg",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1",
    category: "TV Shows",
    rating: 4.6,
    year: 2013
  },
  {
    id: 10,
    title: "The Mandalorian",
    description: "The travels of a lone bounty hunter in the outer reaches of the galaxy, far from the authority of the New Republic.",
    image: "https://www.hdwallpapers.in/download/the_mandalorian_4k-3840x2160.jpg",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1",
    category: "TV Shows",
    rating: 4.7,
    year: 2019
  },
  {
    id: 11,
    title: "The Godfather",
    description: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
    image: "https://w0.peakpx.com/wallpaper/557/513/HD-wallpaper-the-godfather-marlon-brando-vito-corleone.jpg",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1",
    category: "My List",
    rating: 4.9,
    year: 1972
  },
  {
    id: 12,
    title: "Dhurandhar",
    description: "Dhurandhar is a genre-bending, edge-of-the-seat action thriller with big stars playing iconic characters. Told with audacious swagger, the story follows a mysterious traveller as he slips into the heart of Karachi's underbelly and rises through its ranks with lethal precision, only to tear the notorious ISI-Underworld nexus apart from within.",
    image: "https://assets-in.bmscdn.com/discovery-catalog/events/et00452447-yjcwpvypmm-landscape.jpg",
    videoUrl: "https://www.youtube.com/embed/BKOVzHcjEIo?autoplay=1",
    category: "Trending Now",
    rating: 5.0,
    year: 2025
  }
]

export default function HomePage() {
  const [selectedMovie, setSelectedMovie] = useState(movies[0])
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

  const categories = [...new Set(movies.map(movie => movie.category))]

  // Filter categories based on user login status
  const filteredCategories = categories.filter(category => {
    if (category === 'Continue Watching') {
      return user !== null // Only show Continue Watching if user is logged in
    }
    return true
  })

  return (
    <AuthGuard>
      <div className="min-h-screen bg-black">
        <Navbar />
        <Hero movies={movies.filter(movie => movie.category === 'Trending Now')} />
        
        <div className="px-4 py-8">
          {filteredCategories.map((category) => (
            <MovieRow
              key={category}
              category={category}
              movies={movies.filter(movie => movie.category === category)}
              onMovieSelect={setSelectedMovie}
            />
          ))}
        </div>
      </div>
    </AuthGuard>
  )
}
