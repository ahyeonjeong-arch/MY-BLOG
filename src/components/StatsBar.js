const STATS = [
  { value: "65개", label: "연결 오피스 네트워크" },
  { value: "510여 개", label: "디지털 미디어 수" },
  { value: "100만 명+", label: "월 도달 직장인 수" },
  { value: "900건+", label: "누적 집행 광고 건수" },
];

export default function StatsBar() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {STATS.map((stat) => (
        <div
          key={stat.label}
          className="rounded-3xl bg-white px-4 py-8 text-center shadow-sm ring-1 ring-black/5"
        >
          <p className="text-3xl font-extrabold text-orange sm:text-4xl">
            {stat.value}
          </p>
          <p className="mt-2 text-sm font-medium text-ink/60">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
