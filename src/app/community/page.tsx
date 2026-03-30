"use client";

import { useState, useEffect, useCallback } from "react";
import { getSupabase } from "@/lib/supabase";
import ImageUpload from "@/components/ImageUpload";
import CommentSection from "@/components/CommentSection";

interface Post {
  id: string;
  author_name: string;
  caption: string;
  image_url: string;
  bird_type: string;
  created_at: string;
}

export default function CommunityPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPosts = useCallback(async () => {
    const { data } = await getSupabase()
      .from("posts")
      .select("*")
      .order("created_at", { ascending: false });
    if (data) setPosts(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-center mb-2">Community</h1>
      <p className="text-center text-foreground/60 mb-8">
        Draw your bird and share it with everyone!
      </p>

      {/* Upload section */}
      <ImageUpload onUploaded={fetchPosts} />

      {/* Posts feed */}
      <div className="mt-10 space-y-6">
        {loading ? (
          <p className="text-center text-foreground/50">Loading posts...</p>
        ) : posts.length === 0 ? (
          <p className="text-center text-foreground/50">
            No posts yet. Be the first to share!
          </p>
        ) : (
          posts.map((post) => (
            <article
              key={post.id}
              className="bg-card-bg rounded-xl border border-foreground/10 overflow-hidden"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.image_url}
                alt={`Drawing by ${post.author_name}`}
                className="w-full aspect-square object-cover"
              />
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-semibold">{post.author_name}</span>
                  {post.bird_type && (
                    <span className="text-xs px-2 py-0.5 bg-primary/10 text-primary rounded-full">
                      {post.bird_type}
                    </span>
                  )}
                </div>
                {post.caption && (
                  <p className="text-sm text-foreground/70 mb-3">{post.caption}</p>
                )}
                <CommentSection postId={post.id} />
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
