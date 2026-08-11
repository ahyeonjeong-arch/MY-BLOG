// Initial state shown before Supabase is connected, or as a fallback if a
// query fails. Shape matches the `posts` table in supabase/schema.sql.
//
// Ad-portfolio summaries/products below are taken verbatim from what the
// project owner supplied from the FIVE AD service intro deck; thumbnails are
// the real campaign photos in web/public/. Lounge one-liners are taken
// verbatim from the project owner (sourced from fastfive.co.kr/branch_map);
// lounge photos are still themed stock images — swap for the real branch
// photos when available.
export const mockPosts = [
  {
    id: "11111111-1111-4111-8111-111111111111",
    title: "FASTFIVE 강남1호점 라운지 소개",
    category: "lounge",
    image_url:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
    location_name: "강남1호점 · 서울 강남구 테헤란로",
    advertiser: null,
    ad_product: null,
    summary:
      "강남역 도보 3분 거리의 압도적 접근성과 신축 프리미엄. 유능한 인재와 기업을 사로잡는 강남의 랜드마크 라운지입니다.",
    content:
      "강남역 도보 3분 거리의 압도적 접근성과 신축 프리미엄. 유능한 인재와 기업을 사로잡는 강남의 랜드마크 라운지입니다.",
  },
  {
    id: "22222222-2222-4222-8222-222222222222",
    title: "FASTFIVE 을지로1호점 라운지 소개",
    category: "lounge",
    image_url:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&q=80",
    location_name: "을지로1호점 · 서울 중구 을지로",
    advertiser: null,
    ad_product: null,
    summary:
      "CBD 핵심 상권의 뛰어난 교통 편의성. 넓은 캔틴 공간과 차별화된 미팅 시설을 갖춘 전통 비즈니스 거점입니다.",
    content:
      "CBD 핵심 상권의 뛰어난 교통 편의성. 넓은 캔틴 공간과 차별화된 미팅 시설을 갖춘 전통 비즈니스 거점입니다.",
  },
  {
    id: "55555555-5555-4555-8555-555555555555",
    title: "FASTFIVE 강남3호점 라운지 소개",
    category: "lounge",
    image_url:
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1200&q=80",
    location_name: "강남3호점 · 서울 강남구 강남대로",
    advertiser: null,
    ad_product: null,
    summary:
      "강남 대로변 위치로 브랜드 노출 효과가 뛰어난 하이엔드 지점. 세련된 인테리어와 개방감 넘치는 라운지를 제공합니다.",
    content:
      "강남 대로변 위치로 브랜드 노출 효과가 뛰어난 하이엔드 지점. 세련된 인테리어와 개방감 넘치는 라운지를 제공합니다.",
  },
  {
    id: "66666666-6666-4666-8666-666666666666",
    title: "FASTFIVE 합정1호점 라운지 소개",
    category: "lounge",
    image_url:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&q=80",
    location_name: "합정1호점 · 서울 마포구 합정동",
    advertiser: null,
    ad_product: null,
    summary:
      "홍대·합정 크리에이티브 트렌드의 중심. 감각적인 인테리어로 스타트업 및 에이전시에 최적화된 라운지입니다.",
    content:
      "홍대·합정 크리에이티브 트렌드의 중심. 감각적인 인테리어로 스타트업 및 에이전시에 최적화된 라운지입니다.",
  },
  {
    id: "77777777-7777-4777-8777-777777777777",
    title: "FASTFIVE 서울숲점 라운지 소개",
    category: "lounge",
    image_url:
      "https://images.unsplash.com/photo-1567521464027-f127ff144326?w=1200&q=80",
    location_name: "서울숲점 · 서울 성동구",
    advertiser: null,
    ad_product: null,
    summary:
      "숲세권의 쾌적함과 서울숲역 초역세권 입지. 자연 채광이 우수한 메인 라운지와 몰입도 높은 업무 시설을 제공합니다.",
    content:
      "숲세권의 쾌적함과 서울숲역 초역세권 입지. 자연 채광이 우수한 메인 라운지와 몰입도 높은 업무 시설을 제공합니다.",
  },
  {
    id: "88888888-8888-4888-8888-888888888888",
    title: "FASTFIVE 선릉센트럴점 라운지 소개",
    category: "lounge",
    image_url:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200&q=80",
    location_name: "선릉센트럴점 · 서울 강남구 테헤란로",
    advertiser: null,
    ad_product: null,
    summary:
      "테헤란로 비즈니스 중심지의 프리미엄 오피스. 입주 멤버 간 활발한 교류가 가능한 소셜 라운지를 보유하고 있습니다.",
    content:
      "테헤란로 비즈니스 중심지의 프리미엄 오피스. 입주 멤버 간 활발한 교류가 가능한 소셜 라운지를 보유하고 있습니다.",
  },
  {
    id: "33333333-3333-4333-8333-333333333333",
    title: "삼양식품 까르보불닭납작당면 샘플링 광고",
    category: "ad_portfolio",
    image_url: "/삼양식품.jpg",
    location_name: null,
    advertiser: "삼양식품",
    ad_product: "샘플링 광고",
    summary:
      "패파의 다양한 광고 상품을 통해 까르보불닭납작당면의 생생한 홍보 및 라운지 공간 샘플링 진행",
    content:
      "패파의 다양한 광고 상품을 통해 까르보불닭납작당면의 생생한 홍보 및 라운지 공간 샘플링 진행",
  },
  {
    id: "44444444-4444-4444-8444-444444444444",
    title: "롯데웰푸드 컴포트이츠이너프 샘플링 광고",
    category: "ad_portfolio",
    image_url: "/롯데웰푸드.jpg",
    location_name: null,
    advertiser: "롯데웰푸드 (컴포트이츠이너프)",
    ad_product: "샘플링 광고",
    summary:
      "저당·통곡물 풍부한 단백질 간식 컴포트이츠이너프의 패스트파이브 입주 멤버 대상 식사대용 간식 샘플링",
    content:
      "저당·통곡물 풍부한 단백질 간식 컴포트이츠이너프의 패스트파이브 입주 멤버 대상 식사대용 간식 샘플링",
  },
  {
    id: "99999999-9999-4999-8999-999999999999",
    title: "비플레인 톤업 선크림 샘플링 광고",
    category: "ad_portfolio",
    image_url: "/비플레인.jpg",
    location_name: null,
    advertiser: "비플레인",
    ad_product: "샘플링 광고",
    summary:
      "유동인구가 많은 라운지 공간을 활용한 톤업 선크림 제품 비치 및 직장인 자연스러운 브랜드 체험 유도",
    content:
      "유동인구가 많은 라운지 공간을 활용한 톤업 선크림 제품 비치 및 직장인 자연스러운 브랜드 체험 유도",
  },
  {
    id: "aaaaaaaa-1111-4aaa-8aaa-aaaaaaaaaaaa",
    title: "엔라이즈 데일리 영양젤리 샘플링 광고",
    category: "ad_portfolio",
    image_url: "/엔라이즈.jpg",
    location_name: null,
    advertiser: "엔라이즈 (데일리)",
    ad_product: "샘플링 광고 & 거치형 샘플링",
    summary:
      "건강식품 브랜드 데일리의 영양소 젤리 제품 홍보를 위한 라운지 비치 및 10개 지점 거치형 샘플링 진행",
    content:
      "건강식품 브랜드 데일리의 영양소 젤리 제품 홍보를 위한 라운지 비치 및 10개 지점 거치형 샘플링 진행",
  },
];
