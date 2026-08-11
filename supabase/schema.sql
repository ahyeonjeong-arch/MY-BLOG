-- FIVE AD 포트폴리오 & FASTFIVE 라운지 블로그 - posts 테이블
create table if not exists posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null check (category in ('ad_portfolio', 'lounge')),
  content text not null,
  image_url text,
  location_name text,
  advertiser text,
  ad_product text,
  summary text,
  created_at timestamptz not null default now()
);

-- 마이그레이션: 이전 버전 스키마로 테이블을 이미 만들었다면 아래 3줄만 실행해도 됩니다.
alter table posts add column if not exists advertiser text;
alter table posts add column if not exists ad_product text;
alter table posts add column if not exists summary text;

-- 개인 포트폴리오용 데모 정책: 누구나 읽고 쓸 수 있도록 허용합니다.
-- 운영 단계에서는 insert/update/delete 정책을 로그인 사용자 전용으로 좁혀야 합니다.
alter table posts enable row level security;

drop policy if exists "Public read access" on posts;
create policy "Public read access"
  on posts for select
  using (true);

drop policy if exists "Public insert access" on posts;
create policy "Public insert access"
  on posts for insert
  with check (true);

-- 샘플 데이터: FASTFIVE 6개 지점 라운지 소개 + FIVE AD 광고 포트폴리오(삼양식품/롯데웰푸드/비플레인/엔라이즈)
-- (이미 이전 실행으로 예전 샘플이 들어가 있다면 중복/구버전 데이터가 함께 남으니 필요 시 정리하세요.)
insert into posts (title, category, content, image_url, location_name, advertiser, ad_product, summary) values
(
  'FASTFIVE 강남1호점 라운지 소개',
  'lounge',
  '강남역 도보 3분 거리의 압도적 접근성과 신축 프리미엄. 유능한 인재와 기업을 사로잡는 강남의 랜드마크 라운지입니다.',
  'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80',
  '강남1호점 · 서울 강남구 테헤란로',
  null, null,
  '강남역 도보 3분 거리의 압도적 접근성과 신축 프리미엄. 유능한 인재와 기업을 사로잡는 강남의 랜드마크 라운지입니다.'
),
(
  'FASTFIVE 을지로1호점 라운지 소개',
  'lounge',
  'CBD 핵심 상권의 뛰어난 교통 편의성. 넓은 캔틴 공간과 차별화된 미팅 시설을 갖춘 전통 비즈니스 거점입니다.',
  'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&q=80',
  '을지로1호점 · 서울 중구 을지로',
  null, null,
  'CBD 핵심 상권의 뛰어난 교통 편의성. 넓은 캔틴 공간과 차별화된 미팅 시설을 갖춘 전통 비즈니스 거점입니다.'
),
(
  'FASTFIVE 강남3호점 라운지 소개',
  'lounge',
  '강남 대로변 위치로 브랜드 노출 효과가 뛰어난 하이엔드 지점. 세련된 인테리어와 개방감 넘치는 라운지를 제공합니다.',
  'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1200&q=80',
  '강남3호점 · 서울 강남구 강남대로',
  null, null,
  '강남 대로변 위치로 브랜드 노출 효과가 뛰어난 하이엔드 지점. 세련된 인테리어와 개방감 넘치는 라운지를 제공합니다.'
),
(
  'FASTFIVE 합정1호점 라운지 소개',
  'lounge',
  '홍대·합정 크리에이티브 트렌드의 중심. 감각적인 인테리어로 스타트업 및 에이전시에 최적화된 라운지입니다.',
  'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&q=80',
  '합정1호점 · 서울 마포구 합정동',
  null, null,
  '홍대·합정 크리에이티브 트렌드의 중심. 감각적인 인테리어로 스타트업 및 에이전시에 최적화된 라운지입니다.'
),
(
  'FASTFIVE 서울숲점 라운지 소개',
  'lounge',
  '숲세권의 쾌적함과 서울숲역 초역세권 입지. 자연 채광이 우수한 메인 라운지와 몰입도 높은 업무 시설을 제공합니다.',
  'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=1200&q=80',
  '서울숲점 · 서울 성동구',
  null, null,
  '숲세권의 쾌적함과 서울숲역 초역세권 입지. 자연 채광이 우수한 메인 라운지와 몰입도 높은 업무 시설을 제공합니다.'
),
(
  'FASTFIVE 선릉센트럴점 라운지 소개',
  'lounge',
  '테헤란로 비즈니스 중심지의 프리미엄 오피스. 입주 멤버 간 활발한 교류가 가능한 소셜 라운지를 보유하고 있습니다.',
  'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200&q=80',
  '선릉센트럴점 · 서울 강남구 테헤란로',
  null, null,
  '테헤란로 비즈니스 중심지의 프리미엄 오피스. 입주 멤버 간 활발한 교류가 가능한 소셜 라운지를 보유하고 있습니다.'
),
(
  '삼양식품 까르보불닭납작당면 샘플링 광고',
  'ad_portfolio',
  '패파의 다양한 광고 상품을 통해 까르보불닭납작당면의 생생한 홍보 및 라운지 공간 샘플링 진행',
  '/삼양식품.jpg',
  null,
  '삼양식품',
  '샘플링 광고',
  '패파의 다양한 광고 상품을 통해 까르보불닭납작당면의 생생한 홍보 및 라운지 공간 샘플링 진행'
),
(
  '롯데웰푸드 컴포트이츠이너프 샘플링 광고',
  'ad_portfolio',
  '저당·통곡물 풍부한 단백질 간식 컴포트이츠이너프의 패스트파이브 입주 멤버 대상 식사대용 간식 샘플링',
  '/롯데웰푸드.jpg',
  null,
  '롯데웰푸드 (컴포트이츠이너프)',
  '샘플링 광고',
  '저당·통곡물 풍부한 단백질 간식 컴포트이츠이너프의 패스트파이브 입주 멤버 대상 식사대용 간식 샘플링'
),
(
  '비플레인 톤업 선크림 샘플링 광고',
  'ad_portfolio',
  '유동인구가 많은 라운지 공간을 활용한 톤업 선크림 제품 비치 및 직장인 자연스러운 브랜드 체험 유도',
  '/비플레인.jpg',
  null,
  '비플레인',
  '샘플링 광고',
  '유동인구가 많은 라운지 공간을 활용한 톤업 선크림 제품 비치 및 직장인 자연스러운 브랜드 체험 유도'
),
(
  '엔라이즈 데일리 영양젤리 샘플링 광고',
  'ad_portfolio',
  '건강식품 브랜드 데일리의 영양소 젤리 제품 홍보를 위한 라운지 비치 및 10개 지점 거치형 샘플링 진행',
  '/엔라이즈.jpg',
  null,
  '엔라이즈 (데일리)',
  '샘플링 광고 & 거치형 샘플링',
  '건강식품 브랜드 데일리의 영양소 젤리 제품 홍보를 위한 라운지 비치 및 10개 지점 거치형 샘플링 진행'
);
