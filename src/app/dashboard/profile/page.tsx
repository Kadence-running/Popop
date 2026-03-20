'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'

interface UserProfile {
  id: string
  email: string
  firstName?: string
  lastName?: string
  avatar?: string
  bio?: string
  total_sessions: number
  stats_level: number
  strava_id?: string
}

export default function ProfilePage() {
  const [user, setUser] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    bio: '',
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/user/profile', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        throw new Error('Erreur de chargement')
      }

      const data = await response.json()
      setUser(data)
      setFormData({
        firstName: data.firstName || '',
        lastName: data.lastName || '',
        bio: data.bio || '',
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue')
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/user/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error('Erreur lors de la mise à jour')
      }

      const updated = await response.json()
      setUser(updated)
      setEditing(false)
      setSuccess('Profil mis à jour avec succès')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue')
    }
  }

  const handleConnectStrava = () => {
    // Redirige vers la route OAuth Strava
    window.location.href = '/api/auth/strava'
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-gray-400">Chargement...</p>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center flex-col gap-4">
        <p className="text-red-500">Erreur de chargement</p>
        <Link href="/dashboard" className="text-red-400 hover:text-red-300">
          Retour au tableau de bord
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <div className="bg-gray-900 border-b border-red-900/30 px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/dashboard"
            className="text-red-500 hover:text-red-400 mb-4 inline-block"
          >
            ← Retour
          </Link>
          <h1 className="text-4xl font-bold">Mon Profil</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Profile Avatar */}
        <div className="text-center mb-12 animate-slide-up">
          <div className="inline-block mb-6 animate-float">
            <div className="relative">
              <Image
                src="/profile.svg"
                alt="Profile"
                width={140}
                height={140}
                className="rounded-full border-4 border-red-600"
              />
              <div className="absolute bottom-2 right-2 w-6 h-6 bg-green-500 rounded-full border-4 border-gray-900 animate-pulse-slow"></div>
            </div>
          </div>
          <h1 className="text-3xl font-bold mb-2 animate-slide-down">{user?.firstName ? `${user.firstName} ${user.lastName}` : user?.email}</h1>
          <p className="text-gray-400 text-lg animate-slide-down delay-100">{user?.email}</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-900/20 border border-red-600 text-red-500 rounded-lg animate-slide-up">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 bg-green-900/20 border border-green-600 text-green-500 rounded-lg animate-slide-up">
            {success}
          </div>
        )}

        {/* Profile Info */}
        <div className="bg-gray-900 border border-red-900/30 rounded-xl p-8 mb-8 animate-slide-up">
          <div className="flex justify-between items-start mb-6">
            <h2 className="text-2xl font-bold">Informations Personnelles</h2>
            <button
              onClick={() => setEditing(!editing)}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg font-medium transition duration-300 animate-scale-bounce"
            >
              {editing ? 'Annuler' : 'Éditer'}
            </button>
          </div>

          {editing ? (
            <form onSubmit={handleUpdateProfile} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Prénom
                  </label>
                  <input
                    type="text"
                    value={formData.firstName}
                    onChange={(e) =>
                      setFormData({ ...formData, firstName: e.target.value })
                    }
                    className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-red-600 transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Nom
                  </label>
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) =>
                      setFormData({ ...formData, lastName: e.target.value })
                    }
                    className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-red-600 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Biographie
                </label>
                <textarea
                  value={formData.bio}
                  onChange={(e) =>
                    setFormData({ ...formData, bio: e.target.value })
                  }
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-red-600 transition resize-none"
                  rows={3}
                  placeholder="Parlez un peu de vous..."
                />
              </div>

              <button
                type="submit"
                className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg font-medium transition duration-300"
              >
                Enregistrer les modifications
              </button>
            </form>
          ) : (
            <div className="space-y-4">
              <div>
                <p className="text-gray-400 text-sm">Email</p>
                <p className="text-lg font-medium">{user.email}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-400 text-sm">Prénom</p>
                  <p className="text-lg font-medium">{user.firstName || '-'}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Nom</p>
                  <p className="text-lg font-medium">{user.lastName || '-'}</p>
                </div>
              </div>
              {user.bio && (
                <div>
                  <p className="text-gray-400 text-sm">Biographie</p>
                  <p className="text-lg">{user.bio}</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-6 mb-8">
          <div className="bg-gray-900 border border-red-900/30 rounded-xl p-6 animate-slide-up delay-100 hover:animate-glow">
            <p className="text-gray-400 text-sm mb-2">Séances Réalisées</p>
            <p className="text-4xl font-bold animate-pulse-slow">{user.total_sessions}</p>
          </div>
          <div className="bg-gray-900 border border-red-900/30 rounded-xl p-6 animate-slide-up delay-200 hover:animate-glow">
            <p className="text-gray-400 text-sm mb-2">Niveau</p>
            <p className="text-4xl font-bold animate-pulse-slow">{user.stats_level}</p>
          </div>
        </div>

        {/* Strava Integration */}
        <div className="bg-gray-900 border border-red-900/30 rounded-xl p-8 animate-slide-up delay-300">
          <h2 className="text-2xl font-bold mb-6">Intégration Strava</h2>

          {user.strava_id ? (
            <div className="text-center py-8 animate-scale-bounce">
              <div className="text-4xl mb-4 animate-bounce-slow">✓</div>
              <p className="text-gray-300 mb-4">Votre compte Strava est connecté</p>
              <button
                onClick={() => {
                  // TODO: Implement disconnect
                }}
                className="px-6 py-2 border border-red-600 text-red-500 hover:bg-red-600/10 rounded-lg font-medium transition duration-300"
              >
                Déconnecter
              </button>
            </div>
          ) : (
            <div className="text-center py-8 animate-slide-up">
              <div className="mb-4 animate-float">
                <Image src="/cyclist.svg" alt="Strava" width={80} height={80} className="mx-auto" />
              </div>
              <p className="text-gray-400 mb-6">
                Connectez votre compte Strava pour synchroniser automatiquement vos
                séances
              </p>
              <button
                onClick={handleConnectStrava}
                className="px-8 py-3 bg-orange-600 hover:bg-orange-700 rounded-lg font-bold transition duration-300 animate-scale-bounce"
              >
                Connecter Strava
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
