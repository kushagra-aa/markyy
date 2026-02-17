import { createClient } from '@/lib/supabase/server'
import { BookmarkForm } from '@/components/BookmarkForm'
import { BookmarkList } from '@/components/BookmarkList'
import { Bookmark } from '@/types/bookmark'

export default async function DashboardPage() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) return null

    const { data: bookmarks } = await supabase
        .from('bookmarks')
        .select('*')
        .order('created_at', { ascending: false })

    return (
        <div className="space-y-8">
            <header>
                <h1 className="text-3xl font-bold tracking-tight">Bookmarks</h1>
                <p className="text-muted-foreground mt-1">Manage your saved links in realtime.</p>
            </header>

            <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-1">
                    <BookmarkForm />
                </div>

                <div className="lg:col-span-2 space-y-4">
                    <h3 className="font-semibold text-lg px-1">Your Collection</h3>
                    <BookmarkList
                        initialBookmarks={(bookmarks as Bookmark[]) || []}
                        userId={user.id}
                    />
                </div>
            </div>

            <div className="pt-8 border-t">
                <div className="p-6 bg-muted/50 rounded-xl border border-dashed">
                    <h3 className="font-semibold text-sm mb-4">Account Session</h3>
                    <dl className="grid gap-4 sm:grid-cols-3 text-xs">
                        <div>
                            <dt className="text-muted-foreground mb-1">User ID</dt>
                            <dd className="font-mono truncate">{user.id}</dd>
                        </div>
                        <div>
                            <dt className="text-muted-foreground mb-1">Provider</dt>
                            <dd className="capitalize">{user.app_metadata.provider}</dd>
                        </div>
                        <div>
                            <dt className="text-muted-foreground mb-1">Last Sign In</dt>
                            <dd>{user.last_sign_in_at ? new Date(user.last_sign_in_at).toLocaleString() : 'N/A'}</dd>
                        </div>
                    </dl>
                </div>
            </div>
        </div>
    )
}
