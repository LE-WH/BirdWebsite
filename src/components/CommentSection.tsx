"use client";

import { useState, useEffect, useCallback } from "react";
import { getSupabase } from "@/lib/supabase";

interface Comment {
  id: string;
  author_name: string;
  content: string;
  created_at: string;
}

export default function CommentSection({ postId }: { postId: string }) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [showAll, setShowAll] = useState(false);
  const [name, setName] = useState("");
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const fetchComments = useCallback(async () => {
    const { data } = await getSupabase()
      .from("comments")
      .select("*")
      .eq("post_id", postId)
      .order("created_at", { ascending: true });
    if (data) setComments(data);
  }, [postId]);

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !content.trim()) return;

    setSubmitting(true);
    const { error } = await getSupabase().from("comments").insert({
      post_id: postId,
      author_name: name.trim(),
      content: content.trim(),
    });

    if (!error) {
      setContent("");
      fetchComments();
    }
    setSubmitting(false);
  }

  const visible = showAll ? comments : comments.slice(0, 2);

  return (
    <div className="border-t border-foreground/10 pt-3">
      {/* Comments list */}
      {visible.map((c) => (
        <div key={c.id} className="mb-2">
          <span className="font-medium text-sm">{c.author_name}</span>{" "}
          <span className="text-sm text-foreground/70">{c.content}</span>
        </div>
      ))}

      {comments.length > 2 && !showAll && (
        <button
          onClick={() => setShowAll(true)}
          className="text-xs text-foreground/50 hover:text-foreground mb-2"
        >
          View all {comments.length} comments
        </button>
      )}

      {/* Add comment form */}
      <form onSubmit={handleSubmit} className="flex gap-2 mt-2">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-20 px-2 py-1 text-sm rounded border border-foreground/15 bg-transparent
                     focus:outline-none focus:border-primary"
        />
        <input
          type="text"
          placeholder="Add a comment..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="flex-1 px-2 py-1 text-sm rounded border border-foreground/15 bg-transparent
                     focus:outline-none focus:border-primary"
        />
        <button
          type="submit"
          disabled={submitting || !name.trim() || !content.trim()}
          className="text-sm text-primary font-medium disabled:opacity-50"
        >
          Post
        </button>
      </form>
    </div>
  );
}
