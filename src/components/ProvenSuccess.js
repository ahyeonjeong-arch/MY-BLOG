import BrandLogo from "./BrandLogo";

// Logo files resolved from Wikipedia/Wikimedia Commons via Special:FilePath
// (stable hotlink redirects to the actual file, no upload-hash guessing).
// A few niche brands have no confirmed Commons file — logoUrl is left null
// and BrandLogo renders the clean text-card fallback for those instead.
const BRANDS = [
  {
    name: "CJ ENM",
    logoUrl: "https://en.wikipedia.org/wiki/Special:FilePath/CJ_ENM_Logo.svg",
  },
  {
    name: "제일기획",
    logoUrl:
      "https://en.wikipedia.org/wiki/Special:FilePath/Cheil_Worldwide_logo.svg",
  },
  {
    name: "JTBC",
    logoUrl: "https://en.wikipedia.org/wiki/Special:FilePath/JTBC_logo.svg",
  },
  {
    name: "농심",
    logoUrl:
      "https://en.wikipedia.org/wiki/Special:FilePath/Nongshim_Logo_%28english%29.svg",
  },
  {
    name: "빙그레",
    logoUrl:
      "https://en.wikipedia.org/wiki/Special:FilePath/Binggrae_logo.svg",
  },
  {
    name: "CJ제일제당",
    logoUrl:
      "https://en.wikipedia.org/wiki/Special:FilePath/Cheil_Jedang_logo.png",
  },
  {
    name: "풀무원",
    logoUrl:
      "https://en.wikipedia.org/wiki/Special:FilePath/Pulmuone_logo_2018.jpg",
  },
  {
    name: "호가든",
    logoUrl:
      "https://en.wikipedia.org/wiki/Special:FilePath/Hoegaarden_logo.svg",
  },
  {
    name: "칭따오",
    logoUrl:
      "https://en.wikipedia.org/wiki/Special:FilePath/Tsingtao_Beer_logo_3.png",
  },
  {
    name: "하이네켄",
    logoUrl:
      "https://en.wikipedia.org/wiki/Special:FilePath/Heineken_Logo.svg",
  },
  { name: "콩카페", logoUrl: null },
  {
    name: "로레알",
    logoUrl:
      "https://en.wikipedia.org/wiki/Special:FilePath/L%27Or%C3%A9al_logo.svg",
  },
  {
    name: "코치",
    logoUrl:
      "https://en.wikipedia.org/wiki/Special:FilePath/Coach_New_York_logo.svg",
  },
  { name: "아로마티카", logoUrl: null },
  { name: "한독", logoUrl: null },
  {
    name: "셀트리온",
    logoUrl: "https://en.wikipedia.org/wiki/Special:FilePath/Celltrion_CI.svg",
  },
];

// Quotes are the project owner's exact wording from the FIVE AD service
// intro deck. The deck doesn't attribute them to a named company, so they're
// labeled generically rather than assigning them to a specific brand.
const TESTIMONIALS = [
  {
    quote:
      "샘플링과 현장이벤트를 통해 패스트파이브 멤버들과 높은 상호작용을 할 수 있었습니다. 신규회원가입수 증가와 긍정적 반응이 돋보였습니다.",
    author: "익명 광고주",
  },
  {
    quote:
      "파이브애드 광고집행을 통해 브랜드 메시지를 효과적으로 전달했습니다. 광고 기간동안 상담 문의와 계약 건이 꾸준히 발생했습니다.",
    author: "익명 광고주",
  },
  {
    quote:
      "패스트파이브의 다양한 광고 상품을 활용해 리드 유입과 브랜딩 효과를 모두 달성할 수 있었습니다.",
    author: "익명 광고주",
  },
];

export default function ProvenSuccess() {
  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-stretch">
      <div className="flex h-full flex-col">
        <h3 className="mb-6 text-sm font-semibold uppercase tracking-wide text-ink/40">
          Brands who trusted FIVE AD
        </h3>
        <div className="grid flex-1 grid-cols-4 grid-rows-4 gap-3">
          {BRANDS.map((brand) => (
            <BrandLogo key={brand.name} name={brand.name} logoUrl={brand.logoUrl} />
          ))}
        </div>
      </div>

      <div className="flex h-full flex-col">
        <h3 className="mb-6 text-sm font-semibold uppercase tracking-wide text-ink/40">
          Client feedback
        </h3>
        <div className="flex flex-1 flex-col justify-between gap-4">
          {TESTIMONIALS.map((t, index) => (
            <div
              key={index}
              className="relative rounded-3xl bg-white px-6 py-5 shadow-sm ring-1 ring-black/5"
            >
              <span className="absolute -top-3 left-6 flex h-7 w-7 items-center justify-center rounded-full bg-orange text-sm font-black text-white">
                &rdquo;
              </span>
              <p className="text-sm leading-relaxed text-ink/80">
                {t.quote}
              </p>
              <p className="mt-3 text-xs font-semibold text-ink/40">
                {t.author}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
