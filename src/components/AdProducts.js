const PRODUCTS = [
  {
    badge: "오프라인 체험",
    title: "오피스 라운지 샘플링",
    description:
      "패스트파이브 입주사 직장인들이 매일 머무는 캔틴 및 휴게 라운지에 브랜드 제품을 직접 체험할 수 있도록 비치합니다.",
    features: ["직장인 직접 체험 유도", "높은 타겟 집중도", "생생한 긍정 후기 확보"],
    icon: "☕",
  },
  {
    badge: "옥외 디스플레이",
    title: "디지털 미디어 (DID & 엘리베이터)",
    description:
      "메인 라운지, 엘리베이터 대기 공간 등 직장인 동선 곳곳에 위치한 510여 개 고화질 화면으로 메시지를 전달합니다.",
    features: ["높은 시선 점유율", "전국 주요 거점 일괄 송출", "반복 노출 효과"],
    icon: "📺",
  },
  {
    badge: "온라인 타겟팅",
    title: "뉴스레터 & 멤버십 앱 푸시",
    description:
      "패스트파이브 전용 모바일 앱 및 입주사 전용 뉴스레터를 통해 단독 타겟 프로모션과 제휴 혜택을 딜리버리합니다.",
    features: ["정확한 2040 직장인 타겟", "디지털 다이렉트 전환", "높은 앱 개봉률"],
    icon: "📩",
  },
  {
    badge: "현장 프로모션",
    title: "팝업스토어 & 이벤트 부스",
    description:
      "유동인구가 가장 많은 대표 라운지 메인 공간에 브랜드 전용 팝업 부스를 설치하여 임팩트 있는 현장 마케팅을 진행합니다.",
    features: ["브랜드 가치 현장 전달", "1:1 소통 및 반응 수집", "SNS 현장 이벤트 연계"],
    icon: "🎪",
  },
];

export default function AdProducts() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {PRODUCTS.map((product) => (
        <div
          key={product.title}
          className="group relative flex flex-col justify-between rounded-3xl bg-white p-7 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-1.5 hover:shadow-xl hover:ring-orange/30"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="text-3xl">{product.icon}</span>
              <span className="rounded-full bg-orange/10 px-3 py-1 text-xs font-bold text-orange">
                {product.badge}
              </span>
            </div>

            <h3 className="mt-5 text-xl font-extrabold text-ink group-hover:text-orange transition">
              {product.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-ink/65">
              {product.description}
            </p>
          </div>

          <div className="mt-6 border-t border-black/5 pt-4">
            <ul className="space-y-2">
              {product.features.map((feature, idx) => (
                <li
                  key={idx}
                  className="flex items-center text-xs font-semibold text-ink/75"
                >
                  <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-orange"></span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}
