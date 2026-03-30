"use client";

import { useState, useRef } from "react";
import { getSupabase } from "@/lib/supabase";
import { birds } from "@/data/birds";

interface Props {
  onUploaded: () => void;
}

export default function ImageUpload({ onUploaded }: Props) {
  const [name, setName] = useState("");
  const [caption, setCaption] = useState("");
  const [birdType, setBirdType] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!file || !name.trim()) return;

    setUploading(true);
    try {
      // Upload image to Supabase Storage
      const ext = file.name.split(".").pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

      const { error: uploadError } = await getSupabase().storage
        .from("drawings")
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      // Get public URL
      const { data: urlData } = getSupabase().storage
        .from("drawings")
        .getPublicUrl(fileName);

      // Insert post record
      const { error: insertError } = await getSupabase().from("posts").insert({
        author_name: name.trim(),
        caption: caption.trim(),
        bird_type: birdType,
        image_url: urlData.publicUrl,
      });

      if (insertError) throw insertError;

      // Reset form
      setName("");
      setCaption("");
      setBirdType("");
      setFile(null);
      setPreview(null);
      setExpanded(false);
      if (fileRef.current) fileRef.current.value = "";
      onUploaded();
    } catch (err) {
      console.error("Upload failed:", err);
      alert("Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  }

  if (!expanded) {
    return (
      <button
        onClick={() => setExpanded(true)}
        className="w-full py-4 border-2 border-dashed border-foreground/20 rounded-xl
                   text-foreground/50 hover:border-primary hover:text-primary transition-colors"
      >
        + Share your bird drawing
      </button>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-card-bg rounded-xl border border-foreground/10 p-4 space-y-4"
    >
      <input
        type="text"
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        className="w-full px-3 py-2 rounded-lg border border-foreground/15 bg-transparent
                   focus:outline-none focus:border-primary"
      />

      <select
        value={birdType}
        onChange={(e) => setBirdType(e.target.value)}
        className="w-full px-3 py-2 rounded-lg border border-foreground/15 bg-transparent
                   focus:outline-none focus:border-primary"
      >
        <option value="">Select your bird type (optional)</option>
        {birds.map((b) => (
          <option key={b.id} value={b.name}>
            {b.name} ({b.mbpiType})
          </option>
        ))}
      </select>

      <textarea
        placeholder="Caption (optional)"
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
        rows={2}
        className="w-full px-3 py-2 rounded-lg border border-foreground/15 bg-transparent
                   focus:outline-none focus:border-primary resize-none"
      />

      <div>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          required
          className="text-sm"
        />
        {preview && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={preview}
            alt="Preview"
            className="mt-2 w-full max-h-64 object-contain rounded-lg"
          />
        )}
      </div>

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={uploading || !file || !name.trim()}
          className="px-6 py-2 bg-primary text-white rounded-full hover:bg-primary-light
                     transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {uploading ? "Uploading..." : "Post"}
        </button>
        <button
          type="button"
          onClick={() => setExpanded(false)}
          className="px-4 py-2 text-foreground/50 hover:text-foreground transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
