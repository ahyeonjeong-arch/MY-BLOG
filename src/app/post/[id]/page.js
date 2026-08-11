import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostById } from "@/lib/posts";
import { categoryLabel } from "@/lib/categories";

function formatDate(value) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function PostDetailPage({ params }) {
  const { id } = await params;
  const post = await getPostById(id);

  if (!post) {
    notFound();
  }

  const isAd = post.category === "ad_portfolio";

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-12">
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-1 text-sm font-medium text-ink/50 hover:text-ink"
      >
        ← 목록으로
      </Link>

      <article className="flex flex-col gap-8">
        <header className="flex flex-col gap-4">
          <span
            className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-bold ${
              isAd ? "bg-orange text-white" : "bg-ink text-orange"
            }`}
          >
            {categoryLabel(post.category)}
          </span>
          <h1 className="text-3xl font-extrabold leading-tight text-ink sm:text-4xl">
            {post.title}
          </h1>
          {post.summary ? (
            <p className="text-lg text-ink/70">{post.summary}</p>
          ) : null}
          <div className="flex flex-wrap items-center gap-3 text-sm text-ink/50">
            {post.advertiser ? (
              <span className="font-semibold text-ink/70">
                광고주 {post.advertiser}
              </span>
            ) : null}
            {post.ad_product ? (
              <span className="rounded-full bg-orange/10 px-3 py-1 font-semibold text-orange">
                {post.ad_product}
              </span>
            ) : null}
            {post.location_name ? (
              <span className="font-semibold text-ink/70">
                📍 {post.location_name}
              </span>
            ) : null}
            <span>{formatDate(post.created_at)}</span>
          </div>
        </header>

        {post.image_url ? (
          <div className="overflow-hidden rounded-3xl bg-ink/5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.image_url}
              alt={post.title}
              className="w-full object-cover"
            />
          </div>
        ) : null}

        <div className="whitespace-pre-line text-base leading-8 text-ink/80">
          {post.content}
        </div>
      </article>
    </main>
  );
}
