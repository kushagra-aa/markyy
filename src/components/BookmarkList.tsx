"use client";

import { useEffect, useState } from "react";
import { Bookmark } from "@/types/bookmark";
import { BookmarkItem } from "./BookmarkItem";
import { createClient } from "@/lib/supabase/client";

interface BookmarkListProps {
  initialBookmarks: Bookmark[];
  userId: string;
}

export function BookmarkList({ initialBookmarks, userId }: BookmarkListProps) {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>(initialBookmarks);
  const supabase = createClient();

  useEffect(() => {
    const channel = supabase
      .channel(`bookmarks:${userId}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "bookmarks",
          filter: `user_id=eq.${userId}`,
        },
        (payload) => {
          if (payload.eventType === "INSERT") {
            const newBookmark = payload.new as Bookmark;
            setBookmarks((prev) => [newBookmark, ...prev]);
          } else if (payload.eventType === "DELETE") {
            const deletedId = payload.old.id;
            setBookmarks((prev) => prev.filter((b) => b.id !== deletedId));
          }
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [userId, supabase]);

  if (bookmarks.length === 0) {
    return (
      <div className="p-12 border border-dashed flex flex-col items-center justify-center text-center space-y-2 text-muted-foreground">
        <p className="text-xs uppercase font-bold">No bookmarks found</p>
        <p className="text-[10px] font-mono">
          _ system ready _ waiting for input
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-px bg-border border overflow-hidden">
      {bookmarks.map((bookmark) => (
        <BookmarkItem key={bookmark.id} bookmark={bookmark} />
      ))}
    </div>
  );
}
