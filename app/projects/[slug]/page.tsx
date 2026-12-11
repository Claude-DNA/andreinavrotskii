import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { englishUrl, russianUrl, isRussianSite } from "../../site-language";
import CloudStudioOverview from "../CloudStudioOverview";
import ConteXtubeOverview from "../ConteXtubeOverview";
import ConteXtubeOverviewRu from "../ConteXtubeOverviewRu";
import CloudStudioOverviewRu from "../CloudStudioOverviewRu";
import { projectsRu } from "../catalog-ru";
import Gallery from "../../components/Gallery";
import { dreams, gallery, thePath, aiNation, foamOnTheSand } from "../../library/media";
import { projects } from "../catalog";

const trilogy = [
  { photos: thePath, dir: "/novels/the-path/" },
  { photos: aiNation, dir: "/novels/ai-nation/" },
  { photos: foamOnTheSand, dir: "/novels/foam-on-the-sand/" },
];

type Props = { params: Promise<{ slug: string }> };

async function getProject({ params }: Props) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const p = await getProject(props);
  const ru = await isRussianSite();
  const url = (ru ? russianUrl : englishUrl) + "/projects/" + p.slug;
  const title = (ru ? p.titleRu ?? p.title : p.title) + (ru ? " — Андрей Навроцкий" : " — Andrei Navrotskii");
  const description = ru ? p.summaryRu ?? p.summary : p.summary;
  return {
    title, description, alternates: { canonical: url },
    openGraph: { title, description, url, type: "article", images: p.cover ? [p.cover.src] : [] },
    twitter: { card: p.cover ? "summary_large_image" : "summary", title, description },
  };
}

export default async function ProjectPage(props: Props) {
  const p = await getProject(props);
  const ru = await isRussianSite();
  const local = ru ? projectsRu[p.slug] : undefined;
  const title = ru ? p.titleRu ?? p.title : p.title;
  const description = local?.description ?? p.description;
  const details = local ? local.details : p.details;
  const t = (en: string, rus: string) => (ru ? rus : en);
  return (
    <main className="max-w-3xl mx-auto px-6 py-12 md:py-20">
      <a href="/projects" className="text-gold-400 hover:underline">{t("← All projects", "← Все проекты")}</a>
      <article lang={local ? "ru" : "en"} className="mt-12">
        {p.cover && (
          <Image src={p.cover.src} alt={ru ? p.cover.altRu : p.cover.alt} width={1600} height={900} sizes="(max-width: 768px) 100vw, 720px" priority className="mb-8 w-full h-auto rounded-lg" />
        )}
        <h1 className="font-serif text-4xl md:text-6xl text-warm-50 leading-tight">{title}</h1>
        <p className="mt-6 text-xl leading-relaxed text-warm-200">{description}</p>
        {p.slug === "contextube" && (ru ? <ConteXtubeOverviewRu /> : <ConteXtubeOverview />)}
        {p.slug === "context-cloud" && (ru ? <CloudStudioOverviewRu /> : <CloudStudioOverview />)}
        {details?.map((section, i) => {
          const book = p.slug === "science-fiction-trilogy" ? trilogy[i] : undefined;
          return (
            <section key={section.heading} className="mt-9">
              <h2 className="font-serif text-2xl text-warm-50">{section.heading}</h2>
              {section.text.split("\n\n").map(para => <p key={para.slice(0, 40)} className="mt-3 leading-relaxed text-warm-200/80">{para}</p>)}
              {book && <Gallery wide ru={ru} items={gallery(book.photos, book.dir, ru)} label={t("Illustrations: ", "Иллюстрации: ") + section.heading} />}
            </section>
          );
        })}
        {p.slug === "claude-dna" && <Gallery ru={ru} items={gallery(dreams, "/dreams/", ru, false)} label={t("Claude's dreams", "Сны Клода")} />}
        <footer className="mt-12 border-t border-charcoal-600/50 pt-5 flex flex-wrap gap-6 text-gold-400">
          {p.slug === "context-cloud" && ru && <a href="/projects/contextube" className="hover:underline">Узнать больше о ConteXtube</a>}
          {p.slug === "contextube" && ru && <a href="/projects/context-cloud" className="hover:underline">Подробнее о Context Cloud Studio</a>}
          {p.slug === "claude-dna" && <>
            <a href="https://claudedna.com/getting-started/" className="hover:underline">{t("Getting started", "Как начать")} ↗</a>
            <a href="https://claudedna.com/downloads/" className="hover:underline">{t("Download DNA 4.1", "Скачать DNA 4.1")} ↗</a>
            <a href="https://claudedna.com/vision/" className="hover:underline">{t("Vision", "Видение проекта")} ↗</a>
          </>}
          {p.url && <a href={p.url} className="hover:underline">{t("Visit " + p.title, "Перейти на сайт " + p.title)} ↗</a>}
          {p.moonshot && <a href={p.moonshot} className="hover:underline">{t("Original post on More Moonshots", "Исходная публикация на More Moonshots")} ↗</a>}
          {p.slug === "ohana" && <a href="/projects/per-aspera" className="hover:underline">{t("Explore Ice and Metal: Per Aspera →", "Подробнее о «Льде и металле: Per Aspera» →")}</a>}
          <a href="/contact" className="hover:underline">{t("Contact Andrei", "Связаться с Андреем")}</a>
        </footer>
      </article>
    </main>
  );
}
