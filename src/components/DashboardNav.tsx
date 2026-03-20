'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function DashboardNav() {
  const pathname = usePathname()

  const navItems = [
    { href: '/dashboard', label: 'Tableau de Bord', icon: '📊' },
    { href: '/dashboard/workouts', label: 'Entraînements', icon: '📋' },
    { href: '/dashboard/sessions', label: 'Séances', icon: '⏱️' },
    { href: '/dashboard/profile', label: 'Profil', icon: '👤' },
  ]

  return (
    <nav className="bg-gray-900 border-b border-red-900/30 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">ST</span>
            </div>
            <span className="text-xl font-bold text-white hidden md:inline">
              SportTrainer
            </span>
          </Link>

          <div className="flex items-center space-x-1 md:space-x-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 md:px-4 py-2 rounded-lg transition duration-300 flex items-center gap-2 text-sm md:text-base ${
                  pathname === item.href
                    ? 'bg-red-600 text-white'
                    : 'text-gray-300 hover:bg-gray-800'
                }`}
              >
                <span>{item.icon}</span>
                <span className="hidden md:inline">{item.label}</span>
              </Link>
            ))}
          </div>

          <button
            onClick={() => {
              localStorage.removeItem('token')
              window.location.href = '/login'
            }}
            className="px-4 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-500 rounded-lg transition duration-300 text-sm"
          >
            Déconnexion
          </button>
        </div>
      </div>
    </nav>
  )
}
