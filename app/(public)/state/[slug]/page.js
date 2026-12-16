import Link from "next/link";
import { notFound } from "next/navigation";
import NewsCard from "@/components/NewsCard";
import PageShell from "@/components/PageShell";
import StateChips from "@/components/StateChips";
import { FoundCount, StateBlurb } from "@/components/L10n";
import Tx from "@/components/Tx";
import { getNewsList } from "@/lib/api";
import { withoutDrafts } from "@/lib/newsVisibility";
import { articlesForState, findState, statesWithArticles } from "@/lib/usPlaces";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const place = findState(slug);
  if (!place) return { title: "Муж олдсонгүй" };
  return {
    title: `${place.name} | BERS.mn`,
    description: stateDescription(place),
  };
}

export default async function StatePage({ params }) {
  const { slug } = await params;
  const place = findState(slug);
  if (!place) notFound();

  let articles = [];
  let places = [];
  try {
    const news = withoutDrafts(await getNewsList());
    articles = articlesForState(news, place.slug);
    places = statesWithArticles(news);
  } catch (err) {
    console.error("Failed to load state news:", err.message);
  }

  return (
    <PageShell>
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-2 text-sm text-muted"
      >
        <Link href="/" className="transition hover:text-accent">
          <Tx id="nav.home" />
        </Link>
        <span className="text-line">/</span>
        <Link href="/state" className="transition hover:text-accent">
          <Tx id="nav.states" />
        </Link>
        <span className="text-line">/</span>
        <span>{place.name}</span>
      </nav>

      <header className="mb-2 animate-fade-up border-b border-line/70 pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
          {place.name}
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          {place.name}
        </h1>
        <StateBlurb
          place={place}
          className="mt-4 max-w-3xl text-base leading-relaxed text-ink-soft sm:text-lg"
        />
        <FoundCount count={articles.length} className="mt-3 text-sm text-muted" />
        <StateChips states={places} activeSlug={place.slug} limit={12} />
      </header>

      {articles.length === 0 ? (
        <p className="mt-8 border border-line bg-surface/70 px-6 py-12 text-center text-muted">
          <Tx id="states.noneHere" />
        </p>
      ) : (
        <div className="mt-8 flex flex-col gap-5">
          {articles.map((news) => (
            <NewsCard key={news.slug} news={news} />
          ))}
        </div>
      )}
    </PageShell>
  );
}
