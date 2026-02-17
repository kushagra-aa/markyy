'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function createBookmark(formData: { title: string; url: string }) {
    const supabase = await createClient()


    // Validate URL
    try {
        new URL(formData.url)
    } catch (e) {
        throw new Error('Invalid URL')
    }

    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (!user) throw new Error("Not authenticated")

    const { data, error } = await supabase
        .from('bookmarks')
        .insert([
            {
                title: formData.title,
                url: formData.url, user_id: user.id,
            },
        ])
        .select()
        .single()

    if (error) {
        console.error('Error creating bookmark:', error)
        throw new Error('Could not create bookmark')
    }

    revalidatePath('/dashboard')
    return data
}

export async function deleteBookmark(id: string) {
    const supabase = await createClient()

    const { error } = await supabase
        .from('bookmarks')
        .delete()
        .eq('id', id)

    if (error) {
        console.error('Error deleting bookmark:', error)
        return false
    }

    revalidatePath('/dashboard')
    return true
}
