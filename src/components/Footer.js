export default function Footer() {
  return (
    <footer className="bg-orange text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-lg font-extrabold tracking-tight">FIVE AD</p>
          <p className="mt-1 text-xs text-white/80">
            © 2026 FIVE AD. All rights reserved.
          </p>
        </div>
        <a
          href="https://form.jotform.com/252500654695056?utm_source=fastfive.co.kr&utm_medium=referral"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-white underline-offset-4 hover:underline"
        >
          Contact · 광고 문의하기
        </a>
      </div>
    </footer>
  );
}
