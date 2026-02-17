"use client";

import { useState } from "react";
import { Bookmark } from "@/types/bookmark";
import { deleteBookmark } from "@/actions/bookmarks";
import { Trash2, ExternalLink } from "lucide-react";
import { Modal } from "./Modal";

interface BookmarkItemProps {
  bookmark: Bookmark;
}

export function BookmarkItem({ bookmark }: BookmarkItemProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  async function handleDelete() {
    setIsModalOpen(false);
    setIsDeleting(true);
    try {
      const success = await deleteBookmark(bookmark.id);
      if (!success) {
        alert("Failed to delete bookmark");
      }
    } catch {
      alert("An error occurred while deleting");
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <>
      <div className="flex items-center justify-between p-4 bg-card border shadow-none group transition-colors hover:border-white/40">
        <div className="min-w-0 flex-1">
          <h4 className="font-bold truncate text-sm uppercase tracking-tight">
            {bookmark.title}
          </h4>
          <a
            href={bookmark.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted-foreground flex items-center gap-1 hover:text-foreground truncate transition-colors font-mono"
          >
            {bookmark.url}
            <ExternalLink className="w-3 h-3 shrink-0" />
          </a>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          disabled={isDeleting}
          className="ml-4 p-2 text-muted-foreground hover:text-error hover:bg-error/10 transition-colors opacity-0 group-hover:opacity-100 disabled:opacity-40"
          aria-label="Delete bookmark"
        >
          {isDeleting ? "..." : <Trash2 className="w-4 h-4" />}
        </button>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleDelete}
        title="Delete Confirmation"
        message={`Are you sure you want to permanently delete bookmark: "${bookmark.title}"?`}
        confirmLabel="Destroy"
        isDestructive
      />
    </>
  );
}
