'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Search, Bell, User } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function Navbar() {
  const [user, setUser] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [showSearch, setShowSearch] = useState(false)
  const router = useRouter()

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

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/landing')
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-dark">
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center space-x-8">
          <Link href="/landing">
            <h1 className="text-red-600 text-3xl font-bold">NETFLIX</h1>
          </Link>
          <nav className="hidden md:flex space-x-6">
            <Link href="/" className="text-white hover:text-gray-300 transition">Home</Link>
            <Link href="#" className="text-white hover:text-gray-300 transition">TV Shows</Link>
            <Link href="#" className="text-white hover:text-gray-300 transition">Movies</Link>
            <Link href="#" className="text-white hover:text-gray-300 transition">My List</Link>
          </nav>
        </div>

        <div className="flex items-center space-x-4">
          {showSearch && (
            <input
              type="text"
              placeholder="Search movies and shows..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-gray-800 border border-gray-700 text-white px-4 py-2 rounded-md focus:outline-none focus:border-red-600"
              autoFocus
            />
          )}
          
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:text-gray-800"
            onClick={() => setShowSearch(!showSearch)}
          >
            <Search className="h-5 w-5" />
          </Button>

          <Button variant="ghost" size="icon" className="text-white hover:text-gray-800">
            <Bell className="h-5 w-5" />
          </Button>

          {user ? (
            <div className="flex items-center space-x-2">
              <Button variant="ghost" className="text-white hover:text-gray-800 flex items-center space-x-2" onClick={() => router.push('/profile')}>
                <User className="h-5 w-5" />
                <span className="hidden md:inline">{user.email?.split('@')[0]}</span>
              </Button>
              <Button
                variant="ghost"
                onClick={handleSignOut}
                className="text-white hover:text-gray-800"
              >
                Sign Out
              </Button>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <Link href="/auth/login">
                <Button variant="ghost" className="text-white hover:text-gray-800">
                  Sign In
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
