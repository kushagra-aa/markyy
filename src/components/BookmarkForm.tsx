'use client'

import { useState } from 'react'
import { createBookmark } from '@/actions/bookmarks'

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
            setError(err.message || 'Unknown error occurred')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="p-6 bg-card border space-y-4 shadow-none">
            <h3 className="font-bold text-lg uppercase tracking-tight">Add Bookmark</h3>

            <div className="space-y-1">
                <label htmlFor="title" className="text-xs uppercase text-muted-foreground">Title</label>
                <input
                    id="title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter title..."
                    required
                    className="w-full px-3 py-2 bg-background border focus:outline-none focus:border-white transition-all text-sm rounded-none"
                />
            </div>

            <div className="space-y-1">
                <label htmlFor="url" className="text-xs uppercase text-muted-foreground">URL</label>
                <input
                    id="url"
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://..."
                    required
                    className="w-full px-3 py-2 bg-background border focus:outline-none focus:border-white transition-all text-sm rounded-none"
                />
            </div>

            {error && (
                <p className="text-xs text-error font-mono">
                    ERROR: {error.toUpperCase()}
                </p>
            )}

            <button
                type="submit"
                disabled={isLoading}
                className="w-full py-2 px-4 bg-foreground text-background font-bold uppercase text-xs hover:bg-white transition-colors disabled:opacity-40 rounded-none cursor-pointer"
            >
                {isLoading ? 'Adding...' : 'Save Bookmark'}
            </button>
        </form>
    )
}
