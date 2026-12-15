import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="mx-auto flex h-[76px] w-full max-w-6xl items-center justify-between gap-6 px-6 lg:h-20 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5"
          aria-label="ASTedu — الرئيسية"
        >
          {/* The cat is the logo now; the name stays beside it so the site is
              still called ASTedu. */}
          <img
            src="/cat-head.png"
            alt=""
            width={261}
            height={240}
            draggable={false}
            className="h-10 w-auto select-none"
          />
          <span className="font-display text-[22px] leading-none text-brand">
            ASTedu
          </span>
        </Link>

        <nav className="flex items-center gap-5 text-[15px] sm:gap-8">
          <Link
            href="/"
            className="hidden text-ink-soft transition-colors duration-200 hover:text-brand sm:inline"
          >
            الرئيسية
          </Link>
          <Link
            href="/add"
            className="flex h-10 items-center border border-brand bg-brand px-4 text-paper transition-colors duration-200 hover:border-brand-deep hover:bg-brand-deep sm:px-5"
          >
            أضف ملخّصاً
          </Link>
        </nav>
      </div>
    </header>
  );
}
