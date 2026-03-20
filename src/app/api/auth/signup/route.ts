import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const { email, password, firstName, lastName } = await req.json()

    // TODO: Hash password and save to database
    // For now, generate a placeholder token
    console.log('Signup attempt:', { email, password, firstName, lastName })
    const placeholderToken = `placeholder_jwt_token_${Date.now()}`
    
    return NextResponse.json(
      { 
        message: 'Inscription réussie',
        token: placeholderToken,
        user: {
          email,
          firstName,
          lastName,
        }
      },
      { status: 201 }
    )
  } catch (error) {
    return NextResponse.json(
      { error: 'Erreur lors de l\'inscription' },
      { status: 400 }
    )
  }
}
