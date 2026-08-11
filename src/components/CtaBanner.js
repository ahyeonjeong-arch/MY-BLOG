export default function CtaBanner() {
  return (
    <div className="relative overflow-hidden rounded-[2.5rem] bg-ink px-8 py-16 text-center text-white shadow-2xl sm:px-16 sm:py-20">
      {/* Decorative ambient background blur */}
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-orange/20 blur-3xl"></div>
      <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-orange/10 blur-3xl"></div>

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center gap-4">
        <span className="rounded-full bg-orange/20 px-4 py-1.5 text-xs font-black tracking-wide text-orange">
          FIVE AD MEDIA CONSULTING
        </span>
        <h2 className="text-2xl font-extrabold text-white sm:text-4xl">
          브랜드에 꼭 맞는 매체 제안서를 받아보세요
        </h2>
        <p className="text-sm leading-relaxed text-white/70 sm:text-base">
          예산, 타겟 직군, 기간에 맞춘 최적의 오프라인 라운지 샘플링 및 디지털 미디어 믹스를 구성해 드립니다.
        </p>

        {/* Process Steps */}
        <div className="my-6 grid w-full grid-cols-1 gap-4 text-left sm:grid-cols-3">
          <div className="rounded-2xl bg-white/5 p-4 backdrop-blur-sm">
            <span className="text-xs font-bold text-orange">STEP 01</span>
            <p className="mt-1 text-sm font-bold text-white">광고 집행 문의 접수</p>
            <p className="mt-1 text-xs text-white/60">간단한 정보 입력 후 제출</p>
          </div>
          <div className="rounded-2xl bg-white/5 p-4 backdrop-blur-sm">
            <span className="text-xs font-bold text-orange">STEP 02</span>
            <p className="mt-1 text-sm font-bold text-white">1:1 맞춤 제안서 전달</p>
            <p className="mt-1 text-xs text-white/60">담당 매니저 전담 상담</p>
          </div>
          <div className="rounded-2xl bg-white/5 p-4 backdrop-blur-sm">
            <span className="text-xs font-bold text-orange">STEP 03</span>
            <p className="mt-1 text-sm font-bold text-white">캠페인 집행 & 리포트</p>
            <p className="mt-1 text-xs text-white/60">실황 사진 및 결과 보고</p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <a
            href="https://form.jotform.com/252500654695056?utm_source=fastfive.co.kr&utm_medium=referral"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-orange px-8 py-4 text-base font-extrabold text-white shadow-lg transition hover:bg-orange/90 hover:scale-105"
          >
            지금 무료 광고 문의하기 →
          </a>
        </div>
      </div>
    </div>
  );
}

