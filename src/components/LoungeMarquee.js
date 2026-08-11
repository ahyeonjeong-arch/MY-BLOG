import Link from "next/link";

export default function LoungeMarquee({ posts }) {
  if (posts.length === 0) {
    return (
      <p className="py-10 text-center text-ink/50">
        아직 등록된 라운지 소식이 없습니다.
      </p>
    );
  }

  // Duplicated so the CSS marquee (translateX -50%) loops with no visible seam.
  const track = [...posts, ...posts];

  return (
    <div className="overflow-hidden">
      <div className="flex w-max animate-marquee gap-5">
        {track.map((post, index) => (
          <LoungeCard key={`${post.id}-${index}`} post={post} />
        ))}
      </div>
    </div>
  );
}

function LoungeCard({ post }) {
  return (
    <Link
      href={`/post/${post.id}`}
      className="flex h-[470px] w-72 shrink-0 flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="h-[230px] w-full shrink-0 bg-ink/5">
        {post.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.image_url}
            alt={post.title}
            className="h-full w-full object-cover"
          />
        ) : null}
      </div>
      <div className="flex flex-col gap-3 p-6">
        <p className="text-lg font-bold text-ink">
          {post.location_name ?? post.title}
        </p>
        <p className="line-clamp-2 text-sm leading-relaxed text-ink/60">
          {post.summary ?? post.content}
        </p>
      </div>
    </Link>
  );
}
