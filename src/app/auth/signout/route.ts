import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
    const supabase = await createClient()

    // Check if a user's logged in before attempting to log out
    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (user) {
        await supabase.auth.signOut()
    }

    const { origin } = new URL(request.url)
    return NextResponse.redirect(`${origin}/login`, {
        status: 303, // See Other (standard for redirecting after a POST)
    })
}
