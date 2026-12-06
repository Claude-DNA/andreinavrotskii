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
  return { title: w.title, alternates: { canonical: url }, openGraph: { title: w.title, url, type: "article", images: w.art ? [w.art] : [] } };
}
export async function Reader({section, slug}: {section: Section; slug: string}) {
  const w = await edition(section, slug);
  const ru = w.lang === "ru";
  const body: string = (await import("./text/" + w.slug + "-" + w.lang + ".json")).default;
  const other = catalog.find(v => v.slug === slug && v.section === section && v.lang !== w.lang);
  const back = section === "learn" ? "/learn" : section === "essays" ? "/essays" : "/#writing";
  const label = section === "learn" ? (ru ? "← Познавательные статьи" : "← Educational articles") : section === "essays" ? (ru ? "← Эссе" : "← Essays") : (ru ? "← Книги и сценарии" : "← Writing");
  return <main lang={w.lang} className={styles.reader}>
    <a href={back}>{label}</a>
    <article><header><h1>{w.title}</h1><p>{ru ? "Андрей Навроцкий" : "Andrei Navrotskii"}</p>
      {other && <a href={(ru ? englishUrl : russianUrl) + "/" + section + "/" + slug} hrefLang={other.lang}>{ru ? "Read in English" : "Читать по-русски"}</a>}
      {w.playlist && <p><a href={w.playlist}>{ru ? "Смотреть плейлист на YouTube" : "Watch the YouTube playlist"}</a></p>}
    </header>
    {w.art && <img className="mb-8 w-full rounded-lg" src={w.art} alt="" />}
    <div className={styles.prose + " [&_h2]:my-6 [&_h2]:text-3xl [&_h3]:my-4 [&_h3]:text-2xl [&_ul]:list-disc [&_ol]:list-decimal [&_li]:ml-6 [&_a]:underline"} dangerouslySetInnerHTML={{__html:body}} />
    </article><a href={back}>{label}</a>
  </main>;
}
