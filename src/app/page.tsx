'use client'

import Link from 'next/link'
import Image from 'next/image'

export default function Home() {
  return (
    <main className="w-full overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-red-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">ST</span>
            </div>
            <span className="text-xl font-bold text-white">SportTrainer</span>
          </div>
          <div className="hidden md:flex space-x-8">
            <Link
              href="#features"
              className="text-gray-300 hover:text-red-500 transition duration-300"
            >
              Fonctionnalités
            </Link>
            <Link
              href="#strava"
              className="text-gray-300 hover:text-red-500 transition duration-300"
            >
              Strava
            </Link>
            <Link
              href="/login"
              className="px-6 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition duration-300"
            >
              Connexion
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-900/10 via-black to-black"></div>
        <div className="relative max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight animate-slide-up">
            <span className="text-white">Entraînez-vous</span>
            <br />
            <span className="gradient-text">Comme les Pros</span>
          </h1>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto animate-slide-up delay-200">
            Recevez des plans d&apos;entraînement personnalisés basés sur votre progression.
            Connectez Strava pour un suivi en temps réel de vos performances.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up delay-300">
            <Link
              href="/signup"
              className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition duration-300 transform hover:scale-105 animate-scale-bounce"
            >
              Commencer Gratuitement
            </Link>
            <Link
              href="#features"
              className="px-8 py-4 border border-red-600 text-red-500 hover:bg-red-600/10 font-bold rounded-lg transition duration-300"
            >
              En Savoir Plus
            </Link>
          </div>

          {/* Floating Sports Icons */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 max-w-2xl mx-auto">
            <div className="animate-float delay-100">
              <Image src="/runner.svg" alt="Running" width={80} height={80} />
            </div>
            <div className="animate-float delay-200">
              <Image src="/cyclist.svg" alt="Cycling" width={80} height={80} />
            </div>
            <div className="animate-float delay-300">
              <Image src="/swimmer.svg" alt="Swimming" width={80} height={80} />
            </div>
            <div className="animate-float delay-400">
              <Image src="/gym.svg" alt="Gym" width={80} height={80} />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-950">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-16 animate-slide-up">
            Nos <span className="gradient-text">Fonctionnalités</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-8 bg-gray-900/50 border border-red-900/30 rounded-xl hover:border-red-600/50 transition duration-300 animate-slide-up delay-100 hover:animate-glow">
              <div className="w-20 h-20 bg-red-600 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <Image src="/chart.svg" alt="Profil" width={40} height={40} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-center">Profil Personnalisé</h3>
              <p className="text-gray-400 text-center">
                Créez votre profil et suivez vos statistiques de performance en détail.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-8 bg-gray-900/50 border border-red-900/30 rounded-xl hover:border-red-600/50 transition duration-300 animate-slide-up delay-200 hover:animate-glow">
              <div className="w-20 h-20 bg-red-600 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <Image src="/gym.svg" alt="Entraînements" width={40} height={40} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-center">Plans Adaptatifs</h3>
              <p className="text-gray-400 text-center">
                Recevez des entraînements sur mesure en fonction du nombre de séances réalisées.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-8 bg-gray-900/50 border border-red-900/30 rounded-xl hover:border-red-600/50 transition duration-300 animate-slide-up delay-300 hover:animate-glow">
              <div className="w-20 h-20 bg-red-600 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <Image src="/cyclist.svg" alt="Strava" width={40} height={40} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-center">Intégration Strava</h3>
              <p className="text-gray-400 text-center">
                Connectez Strava et synchronisez automatiquement vos sorties en temps réel.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Strava Integration Section */}
      <section id="strava" className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-left">
              <h2 className="text-4xl font-bold mb-6">
                Synchronisé avec <span className="gradient-text">Strava</span>
              </h2>
              <p className="text-gray-400 text-lg mb-8">
                Connectez votre compte Strava et laissez nos algorithmes analyser vos performances
                en temps réel pour vous proposer des entraînements encore plus adaptés.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center space-x-3 animate-slide-up delay-100">
                  <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                  <span className="text-gray-300">Synchronisation en temps réel</span>
                </li>
                <li className="flex items-center space-x-3 animate-slide-up delay-200">
                  <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                  <span className="text-gray-300">Analyse de vos sorties</span>
                </li>
                <li className="flex items-center space-x-3 animate-slide-up delay-300">
                  <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                  <span className="text-gray-300">Recommandations intelligentes</span>
                </li>
                <li className="flex items-center space-x-3 animate-slide-up delay-400">
                  <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                  <span className="text-gray-300">Historique complet</span>
                </li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-red-900/20 to-black p-8 rounded-xl border border-red-900/30 animate-slide-right flex items-center justify-center min-h-96">
              <div className="text-center animate-scale-bounce">
                <Image src="/runner.svg" alt="Integration Strava" width={120} height={120} />
                <p className="text-gray-400 mt-4">Intégration Strava</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-t from-red-900/20 to-black">
        <div className="max-w-4xl mx-auto text-center animate-slide-up">
          <h2 className="text-4xl font-bold mb-6">
            Prêt à <span className="gradient-text">Transformer</span> votre Entraînement ?
          </h2>
          <p className="text-xl text-gray-400 mb-12">
            Rejoignez les sportifs qui optimisent leur entraînement avec SportTrainer.
          </p>
          <Link
            href="/signup"
            className="inline-block px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition duration-300 transform hover:scale-105 animate-scale-bounce"
          >
            Commencer Maintenant
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-red-900/30 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2026 SportTrainer. Tous droits réservés.
          </div>
          <div className="flex space-x-6 text-gray-400 text-sm">
            <Link href="#" className="hover:text-red-500 transition duration-300">
              Politique de Confidentialité
            </Link>
            <Link href="#" className="hover:text-red-500 transition duration-300">
              Conditions d&apos;Utilisation
            </Link>
            <Link href="#" className="hover:text-red-500 transition duration-300">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </main>
  )
}
