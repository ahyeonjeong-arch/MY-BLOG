import { getPosts } from "@/lib/posts";
import StatsBar from "@/components/StatsBar";
import AdProducts from "@/components/AdProducts";
import PortfolioStack from "@/components/PortfolioStack";
import LoungeMarquee from "@/components/LoungeMarquee";
import WhyFiveAd from "@/components/WhyFiveAd";
import ProvenSuccess from "@/components/ProvenSuccess";
import CtaBanner from "@/components/CtaBanner";

export default async function Home() {
  const posts = await getPosts();
  const adPosts = posts.filter((post) => post.category === "ad_portfolio");
  const loungePosts = posts.filter((post) => post.category === "lounge");

  return (
    <main className="flex flex-1 flex-col">
      {/* Hero Section */}
      <section id="about" className="relative overflow-hidden pt-16 pb-12 sm:pt-24 sm:pb-16">
        <div className="mx-auto w-full max-w-6xl px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange/20 bg-orange/10 px-4 py-1.5 text-xs sm:text-sm font-extrabold text-orange shadow-xs">
            <span>✨</span>
            <span>파이브애드 (FIVE AD) 공식 서비스 안내</span>
          </div>

          <h1 className="mx-auto mt-6 max-w-4xl text-3xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-6xl leading-[1.25]">
            직장인의 일상 속에서 만나는 <br className="hidden sm:inline" />
            가장 강력한 <span className="text-orange underline decoration-orange/30 decoration-wavy">브랜드 경험</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base font-medium leading-relaxed text-ink/70 sm:text-lg">
            패스트파이브 65개 프리미엄 오피스 거점, 3만 5천 여 직장인을 사로잡는 차별화된 라운지 샘플링 &amp; 디지털 미디어 솔루션
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://form.jotform.com/252500654695056?utm_source=fastfive.co.kr&utm_medium=referral"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-orange px-8 py-3.5 text-base font-extrabold text-white shadow-lg transition hover:bg-orange/90 hover:scale-105"
            >
              무료 광고 문의하기
            </a>
            <a
              href="#products"
              className="rounded-full border border-black/10 bg-white px-8 py-3.5 text-base font-bold text-ink transition hover:border-orange/30 hover:bg-orange/5"
            >
              광고 상품 둘러보기
            </a>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="mx-auto mt-14 w-full max-w-6xl px-6">
          <StatsBar />
        </div>
      </section>

      {/* Ad Products Section */}
      <section id="products" className="scroll-mt-20 border-t border-black/5 bg-black/[0.015] py-20">
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className="mb-12 text-center">
            <p className="text-xs font-black uppercase tracking-wider text-orange">
              OUR MEDIA PRODUCTS
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-ink sm:text-4xl">
              파이브애드 대표 광고 상품
            </h2>
            <p className="mt-3 text-sm text-ink/65 sm:text-base">
              브랜드의 마케팅 목적과 예산에 맞춰 커스텀 가능한 4대 매체를 제공합니다.
            </p>
          </div>
          <AdProducts />
        </div>
      </section>

      {/* Why Five Ad Section */}
      <section id="why" className="scroll-mt-20 border-t border-black/5 py-20">
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className="mb-12 text-center">
            <p className="text-xs font-black uppercase tracking-wider text-orange">
              WHY FIVE AD
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-ink sm:text-4xl">
              파이브애드만의 3가지 핵심 강점
            </h2>
            <p className="mt-3 text-sm text-ink/65 sm:text-base">
              직장인 타겟 마케팅에서 압도적인 성과를 만들어내는 이유
            </p>
          </div>
          <WhyFiveAd />
        </div>
      </section>

      {/* Lounge Network Section */}
      <section id="lounges" className="scroll-mt-20 border-t border-black/5 bg-black/[0.015] py-20">
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className="mb-10 text-center">
            <p className="text-xs font-black uppercase tracking-wider text-orange">
              FIVE AD OFFLINE NETWORK
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-ink sm:text-4xl">
              전국 패스트파이브 메인 라운지
            </h2>
            <p className="mt-3 text-sm text-ink/65 sm:text-base">
              강남, 을지로, 서울숲, 합정 등 직장인 트렌드 거점에 위치한 프리미엄 라운지
            </p>
          </div>
          <LoungeMarquee posts={loungePosts} />
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="scroll-mt-20 border-t border-black/5 py-20">
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className="mb-12 text-center">
            <p className="text-xs font-black uppercase tracking-wider text-orange">
              FEATURED PORTFOLIO
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-ink sm:text-4xl">
              성공적인 광고 집행 사례
            </h2>
            <p className="mt-3 text-sm text-ink/65 sm:text-base">
              다양한 글로벌 &amp; 리딩 브랜드가 경험한 생생한 샘플링 캠페인을 확인하세요.
            </p>
          </div>
          <PortfolioStack posts={adPosts} />
        </div>
      </section>

      {/* Client Feedback & Brand Logos Section */}
      <section id="reviews" className="scroll-mt-20 border-t border-black/5 bg-black/[0.015] py-20">
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className="mb-12 text-center">
            <p className="text-xs font-black uppercase tracking-wider text-orange">
              PROVEN SUCCESS & REVIEWS
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-ink sm:text-4xl">
              함께한 대표 브랜드 &amp; 광고주 후기
            </h2>
            <p className="mt-3 text-sm text-ink/65 sm:text-base">
              수많은 검증된 브랜드들이 파이브애드와 함께 성공적인 캠페인을 만들었습니다.
            </p>
          </div>
          <ProvenSuccess />
        </div>
      </section>

      {/* Contact & Inquiry Section */}
      <section id="inquiry" className="scroll-mt-20 border-t border-black/5 py-20">
        <div className="mx-auto w-full max-w-6xl px-6">
          <CtaBanner />
        </div>
      </section>
    </main>
  );
}

