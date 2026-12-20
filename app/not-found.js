import Link from "next/link";
import Tx from "@/components/Tx";

export const metadata = {
  title: "Хуудас олдсонгүй",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-28 text-center animate-fade-up">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
        <Tx id="notFound.kicker" />
      </p>
      <h1 className="mt-3 font-display text-7xl font-bold tracking-tight text-ink">
        404
      </h1>
      <p className="mt-4 text-lg text-muted">
        <Tx id="notFound.body" />
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 bg-accent px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-accent-deep"
      >
        <Tx id="notFound.back" />
        <span aria-hidden>→</span>
      </Link>
    </div>
  );
}
