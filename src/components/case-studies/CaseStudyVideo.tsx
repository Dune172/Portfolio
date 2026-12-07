import type { CaseStudyVideo as Video } from "@/content/case-studies/types";

/**
 * A silent, self-hosted video with native controls. Because the videos have
 * no audio, the text description is the accessible alternative to the
 * video-only content, kept one click away under the player.
 */
export function CaseStudyVideo({ video }: { video: Video }) {
  return (
    <figure className="my-10">
      <div className="overflow-hidden border border-border bg-charcoal">
        <video
          className="block h-auto w-full"
          controls
          muted
          playsInline
          preload="none"
          poster={video.poster}
          width={video.width}
          height={video.height}
          aria-label={video.title}
        >
          <source src={video.src} type="video/mp4" />
          Your browser doesn&rsquo;t support embedded video. The text
          description below covers what the video shows.
        </video>
      </div>
      <figcaption className="mt-3 text-xs leading-relaxed text-muted">
        <span className="font-semibold text-ink-light">{video.title}.</span>{" "}
        {video.caption}
      </figcaption>
      <details className="mt-3 border-l-2 border-border pl-4 text-sm text-ink-light">
        <summary className="cursor-pointer text-xs font-semibold uppercase tracking-[0.15em] text-cobalt">
          Text description
        </summary>
        <p className="mt-2 leading-relaxed">{video.description}</p>
      </details>
    </figure>
  );
}
