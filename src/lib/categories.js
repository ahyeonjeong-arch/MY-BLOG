export const CATEGORIES = [
  { value: "all", label: "전체" },
  { value: "ad_portfolio", label: "광고 포트폴리오" },
  { value: "lounge", label: "지점 라운지 안내" },
];

export function categoryLabel(value) {
  return CATEGORIES.find((c) => c.value === value)?.label ?? value;
}
