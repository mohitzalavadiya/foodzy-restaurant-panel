'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function login(formData: FormData) {
  const supabase = await createClient()

  const email = formData.get('email') as string
  const password = formData.get('password') as string

  if (!email || !password) {
    redirect('/login?error=' + encodeURIComponent('Email and password are required'))
  }

  const { error } = await supabase.auth.signInWithPassword({ email, password })

  if (error) {
    console.error('Login error:', error.message)
    redirect('/login?error=' + encodeURIComponent(error.message))
  }

  revalidatePath('/', 'layout')
  redirect('/dashboard')
}

export async function signup(formData: FormData) {
  const supabase = await createClient()

  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const full_name = formData.get('full_name') as string

  if (!email || !password || !full_name) {
    redirect('/login?error=' + encodeURIComponent('All fields are required'))
  }

  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name,
      }
    }
  })

  if (authError) {
    console.error('Signup error:', authError.message)
    redirect('/login?error=' + encodeURIComponent(authError.message))
  }

  if (authData.user) {
    // Create profile - using upsert to avoid conflicts if user already exists in auth but not profile
    const { error: profileError } = await supabase.from('profiles').upsert({
      id: authData.user.id,
      email: email,
      full_name: full_name,
      role: 'owner',
    })

    if (profileError) {
      console.error('Profile creation error:', profileError.message)
      // We don't necessarily want to block if user was created but profile failed
      // but for this app the profile is critical.
      redirect('/login?error=' + encodeURIComponent('Account created but profile setup failed: ' + profileError.message))
    }
  }

  revalidatePath('/', 'layout')
  redirect('/dashboard')
}

export async function logout() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  revalidatePath('/', 'layout')
  redirect('/login')
}
