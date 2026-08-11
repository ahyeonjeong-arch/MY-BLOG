"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import { CATEGORIES } from "@/lib/categories";

const initialForm = {
  title: "",
  category: "lounge",
  image_url: "",
  location_name: "",
  advertiser: "",
  ad_product: "",
  summary: "",
  content: "",
};

export default function WritePage() {
  const router = useRouter();
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const isAd = form.category === "ad_portfolio";

  function updateField(field) {
    return (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!supabase) {
      setError(
        "Supabase 환경 변수가 설정되지 않았습니다. .env.local을 확인해주세요."
      );
      return;
    }
    if (!form.title.trim() || !form.content.trim()) {
      setError("제목과 본문 내용은 필수입니다.");
      return;
    }

    setSubmitting(true);
    const { data, error: insertError } = await supabase
      .from("posts")
      .insert([form])
      .select()
      .single();
    setSubmitting(false);

    if (insertError) {
      setError(insertError.message);
      return;
    }

    router.push(`/post/${data.id}`);
  }

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-12">
      <h1 className="mb-2 text-3xl font-extrabold text-ink">새 글 작성</h1>
      <p className="mb-8 text-ink/50">
        지점 라운지 소식이나 광고 집행 포트폴리오를 등록하세요.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-ink">제목</label>
          <input
            value={form.title}
            onChange={updateField("title")}
            placeholder="예) 강남퍼스트타워점 라운지 소개"
            className="rounded-xl border border-black/10 bg-white px-4 py-3 text-ink outline-none focus:ring-2 focus:ring-orange"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-ink">카테고리</label>
          <div className="flex gap-2">
            {CATEGORIES.filter((c) => c.value !== "all").map((c) => (
              <button
                key={c.value}
                type="button"
                onClick={() =>
                  setForm((prev) => ({ ...prev, category: c.value }))
                }
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  form.category === c.value
                    ? "bg-ink text-orange"
                    : "bg-white text-ink/60 ring-1 ring-black/10 hover:bg-ink/5"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-ink">
            지점명 / 위치 정보
          </label>
          <input
            value={form.location_name}
            onChange={updateField("location_name")}
            placeholder="예) 강남퍼스트타워점 · 서울 강남구 테헤란로"
            className="rounded-xl border border-black/10 bg-white px-4 py-3 text-ink outline-none focus:ring-2 focus:ring-orange"
          />
        </div>

        {isAd ? (
          <>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-ink">광고주</label>
              <input
                value={form.advertiser}
                onChange={updateField("advertiser")}
                placeholder="예) FASTFIVE 강남퍼스트타워점"
                className="rounded-xl border border-black/10 bg-white px-4 py-3 text-ink outline-none focus:ring-2 focus:ring-orange"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-ink">
                집행 광고 상품
              </label>
              <input
                value={form.ad_product}
                onChange={updateField("ad_product")}
                placeholder="예) 인스타그램 릴스 광고"
                className="rounded-xl border border-black/10 bg-white px-4 py-3 text-ink outline-none focus:ring-2 focus:ring-orange"
              />
            </div>
          </>
        ) : null}

        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-ink">
            한줄 요약 소개글
          </label>
          <input
            value={form.summary}
            onChange={updateField("summary")}
            placeholder="카드에 노출될 한 줄 소개를 입력하세요."
            className="rounded-xl border border-black/10 bg-white px-4 py-3 text-ink outline-none focus:ring-2 focus:ring-orange"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-ink">
            대표 이미지 URL
          </label>
          <input
            value={form.image_url}
            onChange={updateField("image_url")}
            placeholder="https://..."
            className="rounded-xl border border-black/10 bg-white px-4 py-3 text-ink outline-none focus:ring-2 focus:ring-orange"
          />
          {form.image_url ? (
            <div className="mt-2 overflow-hidden rounded-xl bg-ink/5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={form.image_url}
                alt="미리보기"
                className="h-48 w-full object-cover"
              />
            </div>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-ink">본문 내용</label>
          <textarea
            value={form.content}
            onChange={updateField("content")}
            rows={10}
            placeholder="포트폴리오 성과 분석 또는 라운지 상세 설명을 입력하세요."
            className="rounded-xl border border-black/10 bg-white px-4 py-3 text-ink outline-none focus:ring-2 focus:ring-orange"
          />
        </div>

        {error ? <p className="text-sm font-medium text-red-600">{error}</p> : null}

        <button
          type="submit"
          disabled={submitting}
          className="rounded-full bg-orange px-6 py-3 text-sm font-bold text-white transition hover:brightness-95 disabled:opacity-50"
        >
          {submitting ? "등록 중..." : "등록하기"}
        </button>
      </form>
    </main>
  );
}
