const STRENGTHS = [
  {
    icon: "📍",
    tag: "일상 동선 침투",
    title: "최적의 광고 노출 공간",
    description:
      "입주사 멤버들의 출퇴근, 미팅, 휴식 등 일상 동선 내 자연스럽게 녹아들어 거부감 없는 긍정적 브랜드 경험을 제공합니다.",
    highlights: ["출퇴근 핵심 동선", "라운지 캔틴 집중 노출", "자연스러운 각인 효과"],
  },
  {
    icon: "🎯",
    tag: "핵심 구매층",
    title: "명확한 타겟 오디언스",
    description:
      "트렌드를 이끄는 2040 직장인 및 각계 대표, 의사결정권자가 집중된 환경에서 유의미한 타겟 마케팅을 전개합니다.",
    highlights: ["2040 트렌드 세터", "구매력 높은 직장인", "기업 의사결정권자"],
  },
  {
    icon: "⚡",
    tag: "시너지 극대화",
    title: "Online & Offline 통합 제안",
    description:
      "오프라인 실물 샘플링과 디스플레이 노출부터 온라인 앱 푸시, 단독 뉴스레터까지 다각도 차별화 솔루션을 제안합니다.",
    highlights: ["온·오프라인 옴니채널", "맞춤형 매체 커스텀", "원스톱 든든한 실행력"],
  },
];

export default function WhyFiveAd() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
      {STRENGTHS.map((strength, index) => (
        <div
          key={strength.title}
          className="relative flex flex-col justify-between rounded-3xl bg-white p-8 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-md"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="text-3xl">{strength.icon}</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-orange/10 text-xs font-black text-orange">
                0{index + 1}
              </span>
            </div>

            <span className="mt-5 inline-block rounded-md bg-beige px-2.5 py-1 text-xs font-bold text-ink/70">
              {strength.tag}
            </span>

            <h3 className="mt-3 text-xl font-extrabold text-ink">
              {strength.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-ink/65">
              {strength.description}
            </p>
          </div>

          <div className="mt-6 border-t border-black/5 pt-4">
            <div className="flex flex-wrap gap-1.5">
              {strength.highlights.map((h, i) => (
                <span
                  key={i}
                  className="rounded-full border border-black/10 bg-black/[0.02] px-2.5 py-1 text-[11px] font-semibold text-ink/75"
                >
                  #{h}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

