import Link from "next/link";

const STICKY_BASE_TOP = 104; // clears the sticky header
const STICKY_STEP = 20; // px each card peeks above the one behind it

export default function PortfolioStack({ posts }) {
  if (posts.length === 0) {
    return (
      <p className="py-16 text-center text-ink/50">
        아직 등록된 광고 포트폴리오가 없습니다.
      </p>
    );
  }

  return (
    <div className="flex flex-col pb-24">
      {posts.map((post, index) => (
        <div
          key={post.id}
          className="sticky"
          style={{
            top: `${STICKY_BASE_TOP + index * STICKY_STEP}px`,
            zIndex: index + 1,
          }}
        >
          <PortfolioCard post={post} />
        </div>
      ))}
    </div>
  );
}

function PortfolioCard({ post }) {
  return (
    <Link
      href={`/post/${post.id}`}
      className="mx-auto block w-full max-w-3xl overflow-hidden rounded-[2rem] bg-white shadow-xl ring-1 ring-black/5 transition hover:shadow-2xl"
    >
      <div className="h-[200px] w-full bg-ink/5 sm:h-[240px]">
        {post.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.image_url}
            alt={post.title}
            className="h-full w-full object-cover"
          />
        ) : null}
      </div>

      <div className="flex flex-col gap-2 px-6 py-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex w-fit rounded-full bg-ink px-3 py-1 text-xs font-bold text-white">
            {post.advertiser ?? "FIVE AD"}
          </span>
          {post.ad_product ? (
            <span className="inline-flex w-fit rounded-full bg-orange/10 px-3 py-1 text-xs font-bold text-orange">
              {post.ad_product}
            </span>
          ) : null}
        </div>
        <p className="text-base font-medium leading-snug text-ink/80">
          {post.summary ?? post.content}
        </p>
      </div>
    </Link>
  );
}
