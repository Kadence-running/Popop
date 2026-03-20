'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'

interface UserProfile {
  id: string
  email: string
  firstName?: string
  lastName?: string
  total_sessions: number
  stats_level: number
}

export default function Dashboard() {
  const [user, setUser] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchUser()
  }, [])

  const fetchUser = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        window.location.href = '/login'
        return
      }

      const response = await fetch('/api/user/profile', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        throw new Error('Erreur lors du chargement du profil')
      }

      const data = await response.json()
      setUser(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-gray-400">Chargement...</p>
      </div>
    )
  }

  if (error || !user) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center flex-col gap-4">
        <p className="text-red-500">{error || 'Profil non trouvé'}</p>
        <Link href="/login" className="text-red-400 hover:text-red-300">
          Retour à la connexion
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="bg-gray-900 border-b border-red-900/30 px-6 py-4">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold">
            <span className="gradient-text">SportTrainer</span>
          </h1>
          <button
            onClick={() => {
              localStorage.removeItem('token')
              window.location.href = '/login'
            }}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition"
          >
            Déconnexion
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Profile Card */}
        <div className="bg-gray-900 border border-red-900/30 rounded-xl p-8 mb-8">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-4xl font-bold mb-2">
                {user.firstName} {user.lastName}
              </h2>
              <p className="text-gray-400">{user.email}</p>
            </div>
            <Link
              href="/dashboard/profile"
              className="px-6 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition"
            >
              Modifier le profil
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Total Sessions */}
          <div className="bg-gray-900 border border-red-900/30 rounded-xl p-6">
            <div className="text-lg text-gray-400 mb-2">Séances Réalisées</div>
            <div className="text-4xl font-bold">{user.total_sessions}</div>
            <div className="text-sm text-red-500 mt-2">+2 cette semaine</div>
          </div>

          {/* Level */}
          <div className="bg-gray-900 border border-red-900/30 rounded-xl p-6">
            <div className="text-lg text-gray-400 mb-2">Niveau</div>
            <div className="text-4xl font-bold">{user.stats_level}</div>
            <div className="text-sm text-red-500 mt-2">Basique</div>
          </div>

          {/* Strava Status */}
          <div className="bg-gray-900 border border-red-900/30 rounded-xl p-6">
            <div className="text-lg text-gray-400 mb-2">Strava</div>
            <div className="text-2xl font-bold">Non connecté</div>
            <Link
              href="/dashboard/strava"
              className="text-sm text-red-500 hover:text-red-400 mt-2 inline-block"
            >
              Connecter maintenant →
            </Link>
          </div>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Link
            href="/dashboard/workouts"
            className="bg-gray-900 border border-red-900/30 rounded-xl p-6 hover:border-red-600/50 transition duration-300 group animate-slide-up delay-100 hover:animate-glow"
          >
            <div className="w-16 h-16 bg-red-600/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition duration-300 group-hover:bg-red-600">
              <Image src="/gym.svg" alt="Entraînements" width={40} height={40} />
            </div>
            <h3 className="text-lg font-bold mb-2">Entraînements</h3>
            <p className="text-gray-400 text-sm">Gérez vos plans d&apos;entraînement</p>
          </Link>

          <Link
            href="/dashboard/sessions"
            className="bg-gray-900 border border-red-900/30 rounded-xl p-6 hover:border-red-600/50 transition duration-300 group animate-slide-up delay-200 hover:animate-glow"
          >
            <div className="w-16 h-16 bg-red-600/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition duration-300 group-hover:bg-red-600">
              <Image src="/chart.svg" alt="Séances" width={40} height={40} />
            </div>
            <h3 className="text-lg font-bold mb-2">Séances</h3>
            <p className="text-gray-400 text-sm">Historique de vos sorties</p>
          </Link>

          <Link
            href="/dashboard/profile"
            className="bg-gray-900 border border-red-900/30 rounded-xl p-6 hover:border-red-600/50 transition duration-300 group animate-slide-up delay-300 hover:animate-glow"
          >
            <div className="w-16 h-16 bg-red-600/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition duration-300 group-hover:bg-red-600">
              <Image src="/runner.svg" alt="Profil" width={40} height={40} />
            </div>
            <h3 className="text-lg font-bold mb-2">Mon Profil</h3>
            <p className="text-gray-400 text-sm">Gérez vos paramètres</p>
          </Link>
        </div>

        {/* Workouts Section */}
        <div className="bg-gray-900 border border-red-900/30 rounded-xl p-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold">Vos Entraînements</h3>
            <Link
              href="/dashboard/workouts/new"
              className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition"
            >
              + Nouvel Entraînement
            </Link>
          </div>

          <div className="text-gray-400 text-center py-12">
            <p>Aucun entraînement planifié</p>
            <p className="text-sm">Créez votre premier entraînement pour commencer</p>
          </div>
        </div>
      </div>
    </div>
  )
}
