import Link from "next/link";
import CatGame from "./CatGame";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-paper px-4 py-2 sm:px-6 lg:px-8">
      <div className="mx-auto flex h-[60px] w-full max-w-6xl items-center justify-between gap-4 rounded-2xl border-[3px] border-ink bg-parchment px-4 shadow-[5px_5px_0_var(--ink)] lg:h-16 lg:px-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5"
          aria-label="عم فوزي القط — الرئيسية"
        >
          {/* The cat is the whole mark now. */}
          <img
            src="/cat-head-round.png"
            alt=""
            width={640}
            height={640}
            draggable={false}
            className="h-10 w-10 select-none rounded-full border-[2.5px] border-ink"
          />
        </Link>

        <nav className="flex items-center gap-1.5 sm:gap-4">
          <Link
            href="/"
            className="hidden text-[15px] font-semibold text-ink transition-colors duration-200 hover:text-coral sm:inline"
          >
            الرئيسية
          </Link>
          <CatGame />
          <span className="hidden lg:inline-flex">
            <Link
              href="/holes"
              aria-label="ادي فوزي على دماغه: لعبة جديدة"
              className="st-btn st-btn-lilac h-9 whitespace-nowrap px-5 text-[14px]"
            >
              <span className="xl:hidden">ادي فوزي</span>
              <span className="hidden xl:inline">ادي فوزي على دماغه</span>
            </Link>
          </span>
          <Link
            href="/youtube"
            aria-label="لخّص لي: فيديو أو ملف"
            className="st-btn st-btn-ghost h-9 whitespace-nowrap px-2 text-[11px] sm:px-5 sm:text-[14px]"
          >
            <span className="sm:hidden">لخّص</span>
            <span className="hidden sm:inline">لخّص لي</span>
          </Link>
          <Link
            href="/sessions"
            aria-label="جلسات المذاكرة على ديسكورد"
            className="st-btn st-btn-ghost h-9 whitespace-nowrap px-2 text-[11px] sm:px-5 sm:text-[14px]"
          >
            <span className="sm:hidden">جلسات</span>
            <span className="hidden sm:inline">الجلسات</span>
          </Link>
          <Link
            href="/add"
            className="st-btn st-btn-coral h-9 whitespace-nowrap px-2 text-[11px] sm:px-5 sm:text-[14px]"
          >
            <span className="sm:hidden">أضف</span>
            <span className="hidden sm:inline">أضف ملخّصاً</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
