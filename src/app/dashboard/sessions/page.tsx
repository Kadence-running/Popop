'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'

interface Session {
  id: string
  title: string
  date: string
  duration: number
  distance?: number
  type: string
}

export default function SessionsPage() {
  const [sessions, setSessions] = useState<Session[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetchSessions()
  }, [])

  const fetchSessions = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/strava/sync', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        setSessions(data.sessions || [])
      } else {
        // Si pas de données Strava, utiliser des données fictives pour la démo
        setSessions([
          {
            id: '1',
            title: 'Course matinale',
            date: new Date().toISOString(),
            duration: 45,
            distance: 8.5,
            type: 'running',
          },
          {
            id: '2',
            title: 'Sortie vélo',
            date: new Date(Date.now() - 86400000).toISOString(),
            duration: 90,
            distance: 25.0,
            type: 'cycling',
          },
        ])
      }
    } catch (error) {
      console.error('Erreur lors du chargement des sessions:', error)
      // Fallback vers des données fictives
      setSessions([
        {
          id: '1',
          title: 'Course matinale',
          date: new Date().toISOString(),
          duration: 45,
          distance: 8.5,
          type: 'running',
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  const getSessionIcon = (type: string) => {
    const icons: Record<string, string> = {
      running: '🏃',
      cycling: '🚴',
      swimming: '🏊',
      gym: '🏋️',
      other: '⚽',
    }
    return icons[type] || '⚽'
  }

  const filteredSessions =
    filter === 'all'
      ? sessions
      : sessions.filter((session) => session.type === filter)

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-gray-400">Chargement...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <div className="bg-gray-900 border-b border-red-900/30 px-6 py-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Mes Séances</h1>
          <p className="text-gray-400">Historique de vos entraînements</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Filter Buttons */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {['all', 'running', 'cycling', 'swimming', 'gym'].map((type, idx) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition duration-300 animate-slide-up ${
                idx === 0 ? 'delay-100' : `delay-${(idx + 1) * 100}`
              } ${
                filter === type
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-900 border border-red-900/30 text-gray-300 hover:border-red-600/50'
              }`}
            >
              {type === 'all' ? 'Toutes' : type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>

        {filteredSessions.length === 0 ? (
          <div className="text-center py-16 animate-slide-up">
            <div className="text-6xl mb-4 animate-bounce-slow">
              <Image src="/chart.svg" alt="Aucune séance" width={80} height={80} className="mx-auto" />
            </div>
            <h2 className="text-2xl font-bold mb-4">Aucune séance</h2>
            <p className="text-gray-400 mb-8">
              Vos séances Strava apparaîtront ici
            </p>
            <Link
              href="/dashboard/profile"
              className="inline-block px-6 py-3 bg-red-600 hover:bg-red-700 rounded-lg font-bold transition duration-300"
            >
              Connecter Strava
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredSessions.map((session, idx) => (
              <div
                key={session.id}
                className={`bg-gray-900 border border-red-900/30 rounded-xl p-6 hover:border-red-600/50 transition duration-300 animate-slide-up delay-${
                  (idx + 1) * 100
                } hover:animate-glow`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="text-4xl animate-float">{getSessionIcon(session.type)}</div>
                    <div>
                      <h3 className="text-lg font-bold">{session.title}</h3>
                      <p className="text-gray-400 text-sm">
                        {new Date(session.date).toLocaleDateString('fr-FR', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg">{session.duration} min</p>
                    {session.distance && (
                      <p className="text-gray-400 text-sm">{session.distance} km</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
