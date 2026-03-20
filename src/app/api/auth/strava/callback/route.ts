import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
  try {
    const code = req.nextUrl.searchParams.get('code')
    const scope = req.nextUrl.searchParams.get('scope')
    console.log('Strava callback scope:', scope) // Log scope for debugging

    if (!code) {
      return NextResponse.json(
        { error: 'Code manquant' },
        { status: 400 }
      )
    }

    const clientId = process.env.STRAVA_CLIENT_ID
    const clientSecret = process.env.STRAVA_CLIENT_SECRET

    if (!clientId || !clientSecret) {
      return NextResponse.json(
        { error: 'Configuration Strava manquante' },
        { status: 500 }
      )
    }

    // Échanger le code contre un token
    const tokenResponse = await fetch('https://www.strava.com/api/v3/oauth/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        client_id: clientId,
        client_secret: clientSecret,
        code,
        grant_type: 'authorization_code',
      }),
    })

    if (!tokenResponse.ok) {
      throw new Error('Erreur lors de l\'échange du code')
    }

    const tokenData = await tokenResponse.json()

    // TODO: Sauvegarder le token en base de données
    // const user = await prisma.user.update({
    //   where: { id: userId },
    //   data: {
    //     strava_id: tokenData.athlete.id,
    //     strava_token: tokenData.access_token,
    //     strava_refresh_token: tokenData.refresh_token,
    //   },
    // })

    // Redirection avec le token
    const response = NextResponse.redirect(new URL('/dashboard', req.url))
    response.cookies.set('strava_token', tokenData.access_token, {
      httpOnly: true,
      secure: true,
      sameSite: 'lax',
    })

    return response
  } catch (error) {
    console.error('Erreur Strava:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la connexion à Strava' },
      { status: 500 }
    )
  }
}
