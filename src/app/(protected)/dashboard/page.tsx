import { createClient } from "@/lib/supabase/server";
import { BookmarkForm } from "@/components/BookmarkForm";
import { BookmarkList } from "@/components/BookmarkList";
import { Bookmark } from "@/types/bookmark";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: bookmarks } = await supabase
    .from("bookmarks")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-12">
      <header className="border-b border-dashed pb-6">
        <h1 className="text-4xl font-bold tracking-tighter uppercase">
          Bookmarks
        </h1>
        <p className="text-muted-foreground mt-1 text-xs font-mono">
          [REALTIME] SYSTEM.SYNC_ACTIVE: TRUE
        </p>
      </header>

      <div className="grid gap-12 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <BookmarkForm />
        </div>

        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-bold text-sm uppercase tracking-widest px-1">
            _ Collection
          </h3>
          <div className="max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
            <BookmarkList
              initialBookmarks={(bookmarks as Bookmark[]) || []}
              userId={user.id}
            />
          </div>
        </div>
      </div>

      <div className="pt-12">
        <div className="p-6 bg-card border border-dashed rounded-none">
          <h3 className="font-bold text-xs uppercase mb-6 tracking-widest">
            [ Account Session ]
          </h3>
          <dl className="grid gap-8 sm:grid-cols-3 text-[10px] font-mono whitespace-nowrap overflow-hidden">
            <div>
              <dt className="text-muted-foreground mb-1 uppercase">_ id</dt>
              <dd className="truncate text-foreground border-l border-white/20 pl-2">
                {user.id}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground mb-1 uppercase">
                _ provider
              </dt>
              <dd className="capitalize border-l border-white/20 pl-2">
                {user.app_metadata.provider}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground mb-1 uppercase">
                _ last_auth
              </dt>
              <dd className="border-l border-white/20 pl-2">
                {user.last_sign_in_at
                  ? new Date(user.last_sign_in_at).toISOString()
                  : "N/A"}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
