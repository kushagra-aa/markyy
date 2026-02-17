'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'

const bookmarkSchema = z.object({
    title: z.string().min(1, "Title is required"),
    url: z.string().url("Invalid URL format"),
})

export async function createBookmark(formData: { title: string; url: string }) {
    const supabase = await createClient()

    // Validate Input
    const validation = bookmarkSchema.safeParse(formData)
    if (!validation.success) {
        throw new Error(validation.error.issues[0].message)
    }

    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (!user) throw new Error("Not authenticated")

    const { data, error } = await supabase
        .from('bookmarks')
        .insert([
            {
                title: validation.data.title,
                url: validation.data.url,
                user_id: user.id,
            },
        ])
        .select()
        .single()

    if (error) {
        console.error('Error creating bookmark:', error)
        throw new Error('Database error: ' + error.message)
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
