import { NextRequest, NextResponse } from 'next/server'

export async function GET(_req: NextRequest) {
  try {
    const clientId = process.env.STRAVA_CLIENT_ID
    const redirectUri = process.env.STRAVA_REDIRECT_URI

    if (!clientId || !redirectUri) {
      return NextResponse.json(
        { error: 'Configuration Strava manquante' },
        { status: 500 }
      )
    }

    // Redirection vers Strava OAuth
    const stravaUrl = new URL('https://www.strava.com/oauth/authorize')
    stravaUrl.searchParams.set('client_id', clientId)
    stravaUrl.searchParams.set('redirect_uri', redirectUri)
    stravaUrl.searchParams.set('response_type', 'code')
    stravaUrl.searchParams.set('scope', 'read,activity:read_all')

    return NextResponse.redirect(stravaUrl.toString())
  } catch (error) {
    return NextResponse.json(
      { error: 'Erreur lors de la connexion à Strava' },
      { status: 500 }
    )
  }
}
