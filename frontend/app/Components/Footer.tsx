import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 border-t-[3px] border-ink">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-6 py-7 sm:flex-row lg:px-8">
        <Link href="/" className="font-display text-lg leading-none text-ink">
          عم فوزي القط
        </Link>
        <p className="text-[11.5px] text-ink-soft">© ٢٠٢٦ عم فوزي القط</p>
      </div>
    </footer>
  );
}
