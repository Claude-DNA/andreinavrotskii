import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { englishUrl, russianUrl, isRussianSite } from "../site-language";
import catalog from "./catalog.json";
import styles from "../writing/kibernetika-na-dvoikh/reader.module.css";

type Section = "writing" | "essays" | "learn";
async function edition(section: Section, slug: string) {
  const lang = await isRussianSite() ? "ru" : "en";
  const work = catalog.find(w => w.section === section && w.slug === slug && w.lang === lang);
  if (!work) notFound();
  return work;
}
export async function readerMetadata(section: Section, slug: string): Promise<Metadata> {
  const w = await edition(section, slug);
  const url = (w.lang === "ru" ? russianUrl : englishUrl) + "/" + section + "/" + slug;
  // Facebook ignores WebP previews, so share cards use the JPG copy of each illustration.
  const images = w.art ? [w.art.replace(/\.webp$/, ".jpg")] : [];
  return { title: w.title, alternates: { canonical: url },
    openGraph: { title: w.title, url, type: "article", images },
    twitter: { card: "summary_large_image", title: w.title, images, creator: "@AndreiNavrotski" } };
}
export async function Reader({section, slug}: {section: Section; slug: string}) {
  const w = await edition(section, slug);
  const ru = w.lang === "ru";
  const body: string = (await import("./text/" + w.slug + "-" + w.lang + ".json")).default;
  const other = catalog.find(v => v.slug === slug && v.section === section && v.lang !== w.lang);
  const series = w.series === "moon";
  const back = section === "learn" ? "/articles/learn" : section === "essays" ? "/articles/essays" : series ? "/writing/series/lunar-base" : "/writing";
  const label = section === "learn" ? (ru ? "← Познавательные статьи" : "← Educational articles") : section === "essays" ? (ru ? "← Эссе" : "← Essays") : series ? (ru ? "← Рассказы с лунной базы" : "← Stories from the Lunar Base") : (ru ? "← Литература и сценарии" : "← Writing");
  const words = body.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / (ru ? 180 : 230)));
  const next = series ? catalog.filter(v => v.series === w.series && v.lang === w.lang && v.section === section)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0)).find(v => (v.order ?? 0) > (w.order ?? 0)) : undefined;
  return <main lang={w.lang} className={styles.reader}>
    <a href={back}>{label}</a>
    <article><header><h1>{w.title}</h1><p>{ru ? "Андрей Навроцкий" : "Andrei Navrotskii"} · {ru ? minutes + " мин чтения" : minutes + " min read"}</p>
      {other && <a href={(ru ? englishUrl : russianUrl) + "/" + section + "/" + slug} hrefLang={other.lang}>{ru ? "Читать на английском" : "Читать по-русски"}</a>}
      {w.playlist && <p><a href={w.playlist}>{ru ? "Смотреть плейлист на YouTube" : "Watch the YouTube playlist"}</a></p>}
    </header>
    {w.art && <img className="mb-8 w-full rounded-lg" src={w.art} alt="" />}
    <div className={styles.prose + " [&_h2]:my-6 [&_h2]:text-3xl [&_h3]:my-4 [&_h3]:text-2xl [&_ul]:list-disc [&_ol]:list-decimal [&_li]:ml-6 [&_a]:underline"} dangerouslySetInnerHTML={{__html:body}} />
    </article>
    {next && <a href={"/" + section + "/" + next.slug}>{ru ? "Следующий рассказ: " : "Next in the series: "}{next.title} →</a>}
    <a href={back}>{label}</a>
  </main>;
}
