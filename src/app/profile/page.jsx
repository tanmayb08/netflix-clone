'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import Navbar from '@/components/Navbar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { User, Settings, CreditCard, HelpCircle, LogOut, Edit, ChevronRight } from 'lucide-react'

export default function ProfilePage() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
      setLoading(false)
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
    window.location.href = '/'
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white">Please sign in to view your profile</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      
      <div className="max-w-6xl mx-auto px-8 py-8">
        <h1 className="text-white text-3xl font-bold mb-8">My Profile</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Info */}
          <div className="lg:col-span-2">
            <Card className="glass-dark border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <User className="mr-2 h-5 w-5" />
                  Profile Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Email</p>
                    <p className="text-white">{user.email}</p>
                  </div>
                  <Button variant="ghost" className="text-white hover:text-gray-300">
                    <Edit className="h-4 w-4" />
                  </Button>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Member Since</p>
                    <p className="text-white">{new Date(user.created_at).toLocaleDateString()}</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Subscription</p>
                    <p className="text-white">Premium Plan</p>
                  </div>
                  <Button variant="ghost" className="text-white hover:text-gray-300">
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Viewing Activity */}
            <Card className="glass-dark border-gray-800 mt-8">
              <CardHeader>
                <CardTitle className="text-white">Recent Viewing Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <img
                      src="https://picsum.photos/seed/stranger-things/60/90.jpg"
                      alt="Stranger Things"
                      className="w-12 h-16 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h4 className="text-white text-sm font-medium">Stranger Things</h4>
                      <p className="text-gray-400 text-xs">Watched 2 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <img
                      src="https://picsum.photos/seed/the-crown/60/90.jpg"
                      alt="The Crown"
                      className="w-12 h-16 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h4 className="text-white text-sm font-medium">The Crown</h4>
                      <p className="text-gray-400 text-xs">Watched yesterday</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <img
                      src="https://picsum.photos/seed/breaking-bad/60/90.jpg"
                      alt="Breaking Bad"
                      className="w-12 h-16 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h4 className="text-white text-sm font-medium">Breaking Bad</h4>
                      <p className="text-gray-400 text-xs">Watched 3 days ago</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Settings & Actions */}
          <div>
            <Card className="glass-dark border-gray-800">
              <CardHeader>
                <CardTitle className="text-white">Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="ghost" className="w-full justify-start text-white hover:bg-gray-800">
                  <Settings className="mr-2 h-4 w-4" />
                  Account Settings
                </Button>
                <Button variant="ghost" className="w-full justify-start text-white hover:bg-gray-800">
                  <CreditCard className="mr-2 h-4 w-4" />
                  Billing & Plans
                </Button>
                <Button variant="ghost" className="w-full justify-start text-white hover:bg-gray-800">
                  <HelpCircle className="mr-2 h-4 w-4" />
                  Help Center
                </Button>
                <Button 
                  variant="ghost" 
                  className="w-full justify-start text-red-500 hover:text-red-400 hover:bg-gray-800"
                  onClick={handleSignOut}
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign Out
                </Button>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="glass-dark border-gray-800 mt-8">
              <CardHeader>
                <CardTitle className="text-white">Your Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-gray-400 text-sm">Movies Watched</p>
                  <p className="text-white text-2xl font-bold">42</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">TV Shows Completed</p>
                  <p className="text-white text-2xl font-bold">18</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Watch Time</p>
                  <p className="text-white text-2xl font-bold">156h</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
