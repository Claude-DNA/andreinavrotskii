import editions from "./catalog.json";
import { projects } from "../projects/catalog";
import forum from "./forum.json";

export const lunarPath = "/writing/series/lunar-base";
export const lunarCover = "/reading/sixth-sense.webp";
export const playlist = editions.find(w => w.playlist)?.playlist;
export const channel = "https://www.youtube.com/@101Artificial-Intelligence";

const special = [
  {slug:"kibernetika-na-dvoikh", lang:"ru", title:"Кибернетика на двоих", art:"/Images/cybernetics/lab.webp"},
  {slug:"problemy-zakhvata", lang:"ru", title:"Проблемы захвата технически развитых планет", art:"/writing/problemy-zakhvata/vstrecha.webp"},
  {slug:"peculiarities-of-planetary-conquest", lang:"en", title:"Peculiarities of Planetary Conquest", art:"/writing/problemy-zakhvata/vstrecha.webp"}
];

export type Entry = {
  slug:string; section:string; lang:string; title:string; art:string;
  date:string | null; order:number; series?:string; category:string;
  status:string; href:string; summary?:string; forum?:string;
};

function topic(slug:string) {
  if (["369","peace-treaty-architecture"].includes(slug)) return "treaty";
  if (["the-swarm","recursive-humanity"].includes(slug)) return "alignment";
  return "society";
}

const publications:Entry[] = [
  ...editions,
  ...special.map(w => ({...w, section:"writing", date:null, order:0}))
].map(w => {
  const original = w.section === "essays" ? forum.find(e => e.slug === w.slug) : undefined;
  return {...w, href:"/" + w.section + "/" + w.slug, status:"published",
    category:w.section === "essays" ? topic(w.slug) : w.section,
    forum:original?.url, summary:w.lang === "en" ? original?.summary : undefined};
});

for (const e of forum) {
  if (publications.some(w => w.slug === e.slug && w.lang === "en")) continue;
  publications.push({...e, section:"essays", lang:"en", date:null, art:"", status:"published",
    category:topic(e.slug), order:publications.find(w => w.slug === e.slug)?.order ?? 7,
    href:e.url, forum:e.url});
}

export function catalog(ru:boolean):Entry[] {
  const lang = ru ? "ru" : "en";
  const local = publications.filter(w => w.lang === lang);
  const fallback = publications.filter(w => w.lang !== lang &&
    !(lang === "en" && w.section === "writing") &&
    !["problemy-zakhvata","peculiarities-of-planetary-conquest"].includes(w.slug) &&
    !local.some(v => v.slug === w.slug && v.section === w.section));
  const cards = projects.map(p => ({
    slug:p.slug, section:"projects", lang, title:ru ? p.titleRu ?? p.title : p.title,
    summary:ru ? p.summaryRu ?? p.summary : p.summary, href:"/projects/" + p.slug,
    art:p.slug === "contextube" ? "/projects/shared-context.webp" : "",
    category:p.slug === "per-aspera" ? "screenplays" : p.slug === "science-fiction-trilogy" ? "novels" : "tools",
    status:p.url ? "active" : "development", date:null, order:0
  }));
  return [...local, ...fallback, ...cards];
}

export function lunarStories(ru:boolean) {
  return catalog(ru).filter(w => w.series === "moon").sort((a,b) => a.order-b.order);
}
