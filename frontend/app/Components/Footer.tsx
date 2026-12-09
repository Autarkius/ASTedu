import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-6 py-9 sm:flex-row lg:px-8">
        <Link
          href="/"
          className="font-display text-lg leading-none text-brand"
        >
          ASTedu
        </Link>
        <p className="text-[11.5px] text-ink-soft">© ٢٠٢٦ ASTedu</p>
      </div>
    </footer>
  );
}
