import catalog from "../library/catalog.json";
import { isRussianSite } from "../site-language";

export async function generateMetadata() {
  return { title: await isRussianSite() ? "Познавательные статьи — Андрей Навроцкий" : "Educational articles — Andrei Navrotskii" };
}

export default async function Learn() {
  const ru = await isRussianSite();
  const lang = ru ? "ru" : "en";
  const articles = catalog.filter(w => w.section === "learn" && w.lang === lang);
  return <main lang={lang} className="mx-auto max-w-3xl px-6 py-16">
    <a href="/#learn" className="text-gold-400">{ru ? "← На главную" : "← Home"}</a>
    <h1 className="my-10 font-serif text-5xl">{ru ? "Познавательные статьи" : "Educational articles"}</h1>
    {articles.map(w => <article key={w.slug} className="border-t border-charcoal-600/50 py-6">
      <a href={"/learn/" + w.slug} className="block hover:text-gold-400">
        <img src={w.art} alt="" className="mb-4 w-full rounded-lg" />
        <h2 className="font-serif text-3xl">{w.title}</h2>
      </a>
      {w.playlist && <a href={w.playlist} className="mt-4 inline-block text-gold-400">{ru ? "Смотреть плейлист на YouTube" : "Watch the YouTube playlist"}</a>}
    </article>)}
  </main>;
}
