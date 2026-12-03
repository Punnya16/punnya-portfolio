"use client";

import { useState } from "react";

function youtubeId(url: string) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.endsWith("youtu.be")) return parsed.pathname.split("/").filter(Boolean)[0] ?? null;
    if (parsed.hostname.endsWith("youtube.com") || parsed.hostname.endsWith("youtube-nocookie.com")) {
      return parsed.searchParams.get("v") ?? parsed.pathname.split("/").filter(Boolean).at(-1) ?? null;
    }
  } catch {
    return null;
  }
  return null;
}

export function DemoVideo({ url, title, poster }: { url: string; title: string; poster?: string }) {
  const id = youtubeId(url);
  const [playing, setPlaying] = useState(false);
  if (!id) return null;

  return playing ? (
    <iframe
      className="youtube-frame"
      src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`}
      title={`${title} demo video`}
      loading="lazy"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
    />
  ) : (
    <div className="youtube-preview" style={poster ? { backgroundImage: `linear-gradient(90deg,rgba(12,13,11,.9),rgba(12,13,11,.35)),url("${poster}")` } : undefined}>
      <button type="button" onClick={() => setPlaying(true)} aria-label={`Play ${title} demo video`}>
        <span aria-hidden="true">▶</span> Play demo
      </button>
      <p>Video loads after you choose to play.</p>
    </div>
  );
}
