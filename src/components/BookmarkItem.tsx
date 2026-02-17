'use client'

import { useState } from 'react'
import { Bookmark } from '@/types/bookmark'
import { deleteBookmark } from '@/actions/bookmarks'
import { Trash2, ExternalLink, Loader2 } from 'lucide-react'

interface BookmarkItemProps {
    bookmark: Bookmark
}

export function BookmarkItem({ bookmark }: BookmarkItemProps) {
    const [isDeleting, setIsDeleting] = useState(false)

    async function handleDelete() {
        if (!confirm('Are you sure you want to delete this bookmark?')) return

        setIsDeleting(true)
        try {
            const success = await deleteBookmark(bookmark.id)
            if (!success) {
                alert('Failed to delete bookmark')
            }
        } catch (err) {
            alert('An error occurred while deleting')
        } finally {
            setIsDeleting(false)
        }
    }

    return (
        <div className="flex items-center justify-between p-4 bg-card border rounded-xl shadow-sm hover:shadow-md transition-shadow group">
            <div className="min-w-0 flex-1">
                <h4 className="font-semibold truncate">{bookmark.title}</h4>
                <a
                    href={bookmark.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground flex items-center gap-1 hover:text-foreground truncate transition-colors"
                >
                    {bookmark.url}
                    <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
            </div>

            <button
                onClick={handleDelete}
                disabled={isDeleting}
                className="ml-4 p-2 text-muted-foreground hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100 disabled:opacity-50"
                aria-label="Delete bookmark"
            >
                {isDeleting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                    <Trash2 className="w-4 h-4" />
                )}
            </button>
        </div>
    )
}
