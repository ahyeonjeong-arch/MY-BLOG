import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-orange">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-orange text-sm font-black text-white shadow-sm">
            5
          </span>
          <span>FIVE AD</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-bold text-ink/70">
          <a href="#about" className="transition hover:text-orange">
            소개
          </a>
          <a href="#products" className="transition hover:text-orange">
            광고 상품
          </a>
          <a href="#why" className="transition hover:text-orange">
            강점
          </a>
          <a href="#lounges" className="transition hover:text-orange">
            라운지 네트워크
          </a>
          <a href="#portfolio" className="transition hover:text-orange">
            포트폴리오
          </a>
          <a href="#reviews" className="transition hover:text-orange">
            광고주 후기
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="https://form.jotform.com/252500654695056?utm_source=fastfive.co.kr&utm_medium=referral"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-orange px-5 py-2.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-orange/90 hover:shadow-md"
          >
            광고 문의하기
          </a>
        </div>
      </div>
    </header>
  );
}

