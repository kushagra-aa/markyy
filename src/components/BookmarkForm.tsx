'use client'

import { useState } from 'react'
import { createBookmark } from '@/actions/bookmarks'
import { Plus, Loader2 } from 'lucide-react'

export function BookmarkForm() {
    const [title, setTitle] = useState('')
    const [url, setUrl] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        setIsLoading(true)
        setError(null)

        try {
            await createBookmark({ title, url })
            setTitle('')
            setUrl('')
        } catch (err: any) {
            setError(err.message || 'Something went wrong')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="p-6 bg-card rounded-xl border shadow-sm space-y-4">
            <h3 className="font-semibold text-lg">Add New Bookmark</h3>

            <div className="space-y-2">
                <label htmlFor="title" className="text-sm font-medium">Title</label>
                <input
                    id="title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Google"
                    required
                    className="w-full px-3 py-2 bg-background border rounded-md focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                />
            </div>

            <div className="space-y-2">
                <label htmlFor="url" className="text-sm font-medium">URL</label>
                <input
                    id="url"
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://example.com"
                    required
                    className="w-full px-3 py-2 bg-background border rounded-md focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                />
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 py-2 px-4 bg-foreground text-background rounded-md font-medium hover:opacity-90 disabled:opacity-50 transition-all"
            >
                {isLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                    <Plus className="w-4 h-4" />
                )}
                {isLoading ? 'Creating...' : 'Add Bookmark'}
            </button>
        </form>
    )
}
