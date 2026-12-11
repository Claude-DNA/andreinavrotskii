import Gallery from "../components/Gallery";
import { gallery } from "./media";
import { crafts, hasPage, Craft } from "./crafts";
import { notFound, redirect } from "next/navigation";
import { catalog, Entry, lunarStories, lunarCover, lunarPath, playlist, channel } from "./index";
import { isRussianSite, englishUrl, russianUrl } from "../site-language";

export type Query = Promise<Record<string,string | string[] | undefined>>;

export function Card({w,ru,art=true,kicker,brief=false}:{w:Entry;ru:boolean;art?:boolean;kicker?:string;brief?:boolean}) {
  const foreign = w.lang !== (ru ? "ru" : "en");
  const external = w.href.startsWith("https:");
  const prefix = foreign && !external ? (ru ? englishUrl : russianUrl) : "";
  return <article className="entry">
    <a className="block" href={prefix + w.href} hrefLang={w.lang}>
      {art && w.art && <img loading="lazy" src={w.art} alt="" />}
      {kicker ? <small>{kicker}</small> : <>
      {w.section!=="projects" && <small>{w.lang==="ru" ? (ru?"На русском":"In Russian") : (ru?"На английском":"In English")}</small>}
      {w.section==="projects" && <small>{w.status==="active" ? (ru?"Работает":"Live") : (ru?"В разработке":"In development")}</small>}
      </>}
      <h3 lang={w.lang}>{w.title}{external && " ↗"}</h3>
      {!brief && w.summary && <p lang={w.lang}>{w.summary}</p>}
    </a>
    {!brief && w.forum && <a className="accent text-sm" href={w.forum}>{external ? "EA Forum ↗" : ru ? "Также на EA Forum ↗" : "Also on EA Forum ↗"}</a>}
  </article>;
}

export function Shelf({items,ru}:{items:Entry[];ru:boolean}) {
  return <div className="shelf">{items.map(w => <Card key={w.href} w={w} ru={ru}/>)}</div>;
}

export async function Writing({searchParams}:{searchParams:Query}) {
  const ru = await isRussianSite();
  const {lang,type} = await searchParams;
  const all = catalog(ru);
  const stories = all.filter(w => w.section==="writing");
  const language = lang==="en" || lang==="ru" ? lang : "";
  const filter = ["stories","novels","screenplays"].find(v => v===type) || "";
  const selected = language ? stories.filter(w => w.lang===language) : stories;
  const list = language && language!==(ru?"ru":"en")
    ? catalog(language==="ru").filter(w => w.section==="writing" && w.lang===language)
    : selected;
  const moon = list.filter(w => w.series==="moon").sort((a,b)=>a.order-b.order);
  const creative = all.filter(w => w.section==="projects" && w.category!=="tools" && (!filter || w.category===filter));
  const seriesUrl = language && language!==(ru?"ru":"en") ? (ru ? englishUrl : russianUrl)+lunarPath : lunarPath;
  return <main className="folio">
    <h1>{ru?"Литература и сценарии":"Writing"}</h1>
    <div className="filters">
      {Object.entries({"":ru?"Все произведения":"All works",stories:ru?"Рассказы":"Short stories",novels:ru?"Романы":"Novels",screenplays:ru?"Сценарии":"Screenplays"}).map(([key,title]) =>
        <a key={key} href={key?"/writing?type="+key:"/writing"} aria-current={filter===key?"true":undefined}>{title}</a>)}
    </div>
    {(!filter || filter==="stories") && <>
      {new Set(stories.map(w=>w.lang)).size>1 && <div className="filters">
        {Object.entries({"":ru?"Все языки":"All languages",en:ru?"Английский":"English",ru:"Русский"}).map(([key,label]) =>
          <a key={key} aria-current={key===language?"true":undefined} href={"/writing?type=stories&lang="+key}>{label}</a>)}
      </div>}
      <h2><a href={seriesUrl}>{ru?"Рассказы с лунной базы":"Stories from the Lunar Base"} →</a></h2>
      <Shelf items={moon} ru={ru}/>
    </>}
    {creative.length>0 && <section>
      <h2>{ru?"В работе":"In progress"}</h2>
      {creative.map(w => <div key={w.slug}>
        <Card w={w} ru={ru}/>
        {w.category==="novels" && <ol className="border-l border-gold-400 pl-5 space-y-3 mb-8">
          {(ru ? ["Путь Людей · Первый контакт","Нация ИИ · Цивилизация машин","Пена на песке · Истоки тысячелетней войны"] :
            ["The Path of People · First contact","AI Nation · A civilization of machines","Foam on the Sand · The origins of a thousand-year war"]).map((title,i)=>
              <li key={title}>{i+1}. {title}</li>)}
        </ol>}
      </div>)}
    </section>}
    {(!filter || filter==="stories") && <>
      <h2>{ru?"Отдельные рассказы":"Standalone stories"}</h2>
      <Shelf items={list.filter(w=>!w.series)} ru={ru}/>
    </>}
  </main>;
}

const essayTopics = (ru:boolean) => ({"":ru?"Все эссе":"All essays",alignment:ru?"Согласование ИИ":"AI alignment",treaty:ru?"Мирный договор":"Peace Treaty Architecture",society:ru?"Общество и будущее":"Society & future"});
const playlistId = "PLSO4ryZtCcXg";

function ArticlesBack({ru}:{ru:boolean}) {
  return <a className="accent" href="/articles">{ru?"← Статьи":"← Articles"}</a>;
}

export async function ArticlesHub({searchParams}:{searchParams:Query}) {
  const ru = await isRussianSite();
  const {topic} = await searchParams;
  if (typeof topic === "string") redirect("/articles/essays?topic=" + encodeURIComponent(topic));
  const all = catalog(ru);
  const count = (section:string) => all.filter(w=>w.section===section).length;
  const doors = [
    {href:"/articles/essays", title:ru?"Эссе":"Essays", total:count("essays"),
     text:ru?"Размышления о будущем человека и ИИ: согласование, архитектура мирного договора, работа и смысл в мире, где ИИ умеет всё.":"Thinking about the future of people and AI: alignment, Peace Treaty Architecture, and work and meaning in a world where AI can do everything."},
    {href:"/articles/learn", title:ru?"Познавательные статьи":"Educational articles", total:count("learn"),
     text:ru?"Простые объяснения того, как устроен ИИ: как модель выбирает следующее слово и чему она научилась до нашего первого вопроса.":"Plain explanations of how AI works: how a model picks its next word and what it learned before we ask our first question."},
    {href:"/articles/videos", title:ru?"Видео":"Videos", total:null,
     text:ru?"Видеосерия «Как на самом деле работает ИИ» и канал 101 Artificial Intelligence на YouTube.":"The video series How AI Really Works and the 101 Artificial Intelligence channel on YouTube."},
  ];
  return <main className="folio">
    <h1>{ru?"Статьи":"Articles"}</h1>
    <p className="max-w-2xl">{ru?"Выберите, с чего начать.":"Choose where to start."}</p>
    <div className="fork">{doors.map(d =>
      <a key={d.href} href={d.href}>
        <span className="headline">{d.title}</span>{d.total!==null && <sup>{d.total}</sup>}
        <p>{d.text}</p>
        <span className="accent">{ru?"Открыть →":"Open →"}</span>
      </a>)}</div>
  </main>;
}

export async function Essays({searchParams}:{searchParams:Query}) {
  const ru = await isRussianSite();
  const {topic} = await searchParams;
  const topics = essayTopics(ru);
  const selected = Object.keys(topics).find(k=>k===topic) || "";
  const essays = catalog(ru).filter(w=>w.section==="essays" && (!selected || w.category===selected)).sort((a,b)=>a.order-b.order);
  return <main className="folio">
    <ArticlesBack ru={ru}/>
    <h1 className="pt-8">{ru?"Эссе":"Essays"}</h1>
    <p className="max-w-2xl">{ru?"Размышления о будущем человека и ИИ. Некоторые эссе также опубликованы на EA Forum.":"Thinking about the future of people and AI. Some essays are also published on the EA Forum."}</p>
    <div className="filters">{Object.entries(topics).map(([k,v])=>
      <a key={k} aria-current={selected===k?"true":undefined} href={k?"/articles/essays?topic="+k:"/articles/essays"}>{v}</a>)}</div>
    <div className="max-w-3xl">{essays.map(w=><Card key={w.slug} w={w} ru={ru}/>)}</div>
    <a href="/projects/claude-dna" className="accent">Claude DNA →</a>
  </main>;
}

export async function Learn() {
  const ru = await isRussianSite();
  const learn = catalog(ru).filter(w=>w.section==="learn").sort((a,b)=>(b.date||"").localeCompare(a.date||""));
  return <main className="folio">
    <ArticlesBack ru={ru}/>
    <h1 className="pt-8">{ru?"Познавательные статьи":"Educational articles"}</h1>
    <p className="max-w-2xl">{ru?"Простые объяснения того, как устроен искусственный интеллект. К статьям есть видео.":"Plain explanations of how artificial intelligence works, with videos to go with them."}</p>
    <div className="max-w-3xl">{learn.map(w=><Card key={w.slug} w={w} ru={ru}/>)}</div>
    <a href="/articles/videos" className="accent">{ru?"Смотреть видео →":"Watch the videos →"}</a>
  </main>;
}

export async function Videos() {
  const ru = await isRussianSite();
  return <main className="folio">
    <ArticlesBack ru={ru}/>
    <h1 className="pt-8">{ru?"Видео":"Videos"}</h1>
    <section>
      <h2>{ru?"Как на самом деле работает ИИ":"How AI Really Works"}</h2>
      <p className="max-w-2xl">{ru?"Четыре видео простым языком: токены и предсказание следующего слова, обучение, память и ошибки.":"Four videos in plain language: tokens and next-token prediction, training, memory and mistakes."}</p>
      <div className="mt-6 aspect-video w-full max-w-3xl overflow-hidden rounded-lg">
        <iframe className="h-full w-full" src={"https://www.youtube-nocookie.com/embed/videoseries?list=" + playlistId}
          title={ru?"Плейлист «Как на самом деле работает ИИ»":"How AI Really Works playlist"} loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowFullScreen />
      </div>
      <div className="filters"><a href={playlist}>{ru?"Открыть плейлист на YouTube":"Open the playlist on YouTube"} ↗</a><a href={channel}>{ru?"Канал 101 Artificial Intelligence":"101 Artificial Intelligence channel"} ↗</a></div>
      <a href="/learn/how-language-models-work" className="accent">{ru?"Прочитать статью к видео →":"Read the article that goes with it →"}</a>
    </section>
    <section className="mt-12">
      <h2>{ru?"3D: процесс работы":"3D pipelines"}</h2>
      <p className="max-w-2xl">{ru?"Как я строю интерьеры и экстерьеры в 3ds Max — от модели до готовой визуализации.":"How I build interiors and exteriors in 3ds Max, from model to finished render."}</p>
      <div className="filters">
        <a href="https://youtube.com/playlist?list=PLSE6AxWnsFcjWIiPkw9Klq3axqkEi5OXK">{ru?"Интерьеры":"Interiors"} ↗</a>
        <a href="https://youtube.com/playlist?list=PLSE6AxWnsFciJZOWD82PZfEWs85wzjLAF">{ru?"Экстерьеры":"Exteriors"} ↗</a>
      </div>
    </section>
  </main>;
}

function CraftLinks({c,ru}:{c:Craft;ru:boolean}) {
  if (!c.links) return null;
  return <>
    <p className="mt-3 max-w-2xl text-sm text-warm-200/80">{ru?"Программы":"Software"}: {c.software}</p>
    <div className="filters mt-4">{c.links.map(l => l.download
      ? <a key={l.href} href={l.href} download>{ru?l.ru:l.en} ↓</a>
      : <a key={l.href} href={l.href}>{ru?l.ru:l.en} ↗</a>)}</div>
  </>;
}

export async function CraftOverview() {
  const ru = await isRussianSite();
  const t = (en:string, rus:string) => ru ? rus : en;
  return <main className="folio">
    <h1>{t("Craft","Ремесло")}</h1>
    <p className="max-w-2xl">{t("Long before stories and AI, I worked with my hands. Here is a selection; each section opens the full collection.","Задолго до рассказов и ИИ я работал руками. Здесь собраны избранные работы, а в каждом разделе можно открыть всю коллекцию.")}</p>
    {crafts.map(c => {
      const title = ru ? c.title.ru : c.title.en;
      const page = hasPage(c);
      return <section key={c.slug} id={c.slug === "3d" ? "design" : c.slug} className="scroll-mt-28 mt-12">
        <h2>{page ? <a href={"/craft/"+c.slug}>{title} →</a> : title}</h2>
        <p className="max-w-2xl">{ru ? c.text.ru : c.text.en}</p>
        <CraftLinks c={c} ru={ru}/>
        <Gallery ru={ru} label={title} items={gallery(c.photos.slice(0, c.preview), c.dir, ru)}/>
        {page && <a className="accent mt-4 inline-block" href={"/craft/"+c.slug}>{t("See all","Смотреть все работы")} ({c.photos.length}) →</a>}
      </section>;
    })}
  </main>;
}

export async function CraftPage({slug}:{slug:string}) {
  const ru = await isRussianSite();
  const c = crafts.find(c => c.slug === slug);
  if (!c) notFound();
  const title = ru ? c.title.ru : c.title.en;
  return <main className="folio">
    <a className="accent" href="/craft">{ru?"← Ремесло":"← Craft"}</a>
    <h1 className="pt-8">{title}</h1>
    <p className="max-w-2xl">{ru ? c.text.ru : c.text.en}</p>
    <CraftLinks c={c} ru={ru}/>
    <Gallery ru={ru} label={title} items={gallery(c.photos, c.dir, ru)}/>
  </main>;
}

export const featuredProjects = ["claude-dna","contextube","context-cloud","life-drive"];

export async function Projects() {
  const ru = await isRussianSite();
  const items = catalog(ru).filter(w=>w.section==="projects");
  const featured = featuredProjects.flatMap(slug=>items.filter(w=>w.slug===slug));
  const other = items.filter(w=>!featuredProjects.includes(w.slug));
  return <main className="folio">
    <h1>{ru?"Проекты":"Projects"}</h1>
    <Shelf items={featured} ru={ru}/>
    <section id="other" className="scroll-mt-28">
      <h2>{ru?"Другие проекты":"Other projects"}</h2>
      <Shelf items={other} ru={ru}/>
    </section>
  </main>;
}

export async function LunarBase() {
  const ru = await isRussianSite();
  const stories = lunarStories(ru);
  return <main className="folio">
    <a className="accent" href="/writing">{ru?"← Все произведения":"← Writing"}</a>
    <h1 className="pt-8">{ru?"Рассказы с лунной базы":"Stories from the Lunar Base"}</h1>
    <img className="cover" src={lunarCover} alt=""/>
    <p>{ru?"Шон и Элвис работают механиками на лунной базе. Когда звучит сирена, им первым приходится выяснять, что на этот раз пошло не так.":"Shawn and Elvis keep the lunar base running. When the sirens sound, the two mechanics get to find out what went wrong this time."}</p>
    <h2>{ru?"Порядок чтения":"Reading order"}</h2>
    <Shelf items={stories} ru={ru}/>
  </main>;
}
