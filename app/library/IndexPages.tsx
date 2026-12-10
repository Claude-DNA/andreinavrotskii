import Gallery from "../components/Gallery";
import { leather, design3d, gallery } from "./media";
import { catalog, Entry, lunarStories, lunarCover, lunarPath, playlist, channel } from "./index";
import { isRussianSite, englishUrl, russianUrl } from "../site-language";

export type Query = Promise<Record<string,string | string[] | undefined>>;

export function Card({w,ru,art=true}:{w:Entry;ru:boolean;art?:boolean}) {
  const foreign = w.lang !== (ru ? "ru" : "en");
  const external = w.href.startsWith("https:");
  const prefix = foreign && !external ? (ru ? englishUrl : russianUrl) : "";
  return <article className="entry">
    <a className="block" href={prefix + w.href} hrefLang={w.lang}>
      {art && w.art && <img loading="lazy" src={w.art} alt="" />}
      {w.section!=="projects" && <small>{w.lang==="ru" ? (ru?"На русском":"In Russian") : (ru?"На английском":"In English")}</small>}
      {w.section==="projects" && <small>{w.status==="active" ? (ru?"Работает":"Live") : (ru?"В разработке":"In development")}</small>}
      <h3 lang={w.lang}>{w.title}{external && " ↗"}</h3>
      {w.summary && <p lang={w.lang}>{w.summary}</p>}
    </a>
    {w.forum && <a className="accent text-sm" href={w.forum}>{external ? "EA Forum ↗" : ru ? "Также на EA Forum ↗" : "Also on EA Forum ↗"}</a>}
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

export async function Articles({searchParams}:{searchParams:Query}) {
  const ru = await isRussianSite();
  const {topic} = await searchParams;
  const topics = {"":ru?"Все эссе":"All essays",alignment:ru?"Согласование ИИ":"AI alignment",treaty:ru?"Мирный договор":"Peace Treaty Architecture",society:ru?"Общество и будущее":"Society & future"};
  const selected = Object.keys(topics).find(k=>k===topic) || "";
  const all = catalog(ru);
  const essays = all.filter(w=>w.section==="essays" && (!selected || w.category===selected)).sort((a,b)=>a.order-b.order);
  const learn = all.filter(w=>w.section==="learn").sort((a,b)=>(b.date||"").localeCompare(a.date||""));
  return <main className="folio">
    <h1>{ru?"Статьи":"Articles"}</h1>
    <div className="filters">
      <a href="#essays">{ru?"Эссе":"Essays"}</a>
      <a href="#learn">{ru?"Познавательные статьи":"Educational articles"}</a>
    </div>
    <section id="essays" className="scroll-mt-28">
      <h2>{ru?"Эссе":"Essays"}</h2>
      <div className="filters">{Object.entries(topics).map(([k,v])=>
        <a key={k} aria-current={selected===k?"true":undefined} href={(k?"/articles?topic="+k:"/articles")+"#essays"}>{v}</a>)}</div>
      <div className="max-w-3xl">{essays.map(w=><Card key={w.slug} w={w} ru={ru}/>)}</div>
      <a href="/projects/claude-dna" className="accent">Claude DNA →</a>
    </section>
    <section id="learn" className="scroll-mt-28 mt-16">
      <h2>{ru?"Познавательные статьи":"Educational articles"}</h2>
      <div className="filters"><a href={playlist}>{ru?"Плейлист AI 101":"AI 101 playlist"} ↗</a><a href={channel}>YouTube ↗</a></div>
      <div className="max-w-3xl">{learn.map(w=><Card key={w.slug} w={w} ru={ru}/>)}</div>
    </section>
  </main>;
}

export async function Craft() {
  const ru = await isRussianSite();
  const t = (en:string, rus:string) => ru ? rus : en;
  const crafts = [
    ["dolls", t("Portrait dolls","Портретные куклы"), t("Dolls that capture the likeness of a real person, made in my own portrait doll studio.","Куклы, передающие черты конкретного человека. Их создавала моя мастерская портретной куклы.")],
    ["leather", t("Leatherwork","Изделия из кожи"), t("Wallets, covers and card holders made by hand, with tooled relief, hand painting and hand stitching.","Кошельки, обложки и картхолдеры ручной работы: рельефное тиснение, роспись и ручной шов.")],
    ["candles", t("Carved candles","Резные свечи"), t("Candles carved by hand.","Свечи, вырезанные вручную.")],
    ["design", t("3D design","3D-дизайн"), t("From 2016 to 2022 I worked as a freelance 3D artist. I built jewellery models for an American jewellery company, for visualisation and 3D-printed casting moulds. I made architectural and interior visualisations for clients and architecture studios. For three years I supervised groups of students at ARCHI.Teach Graphic School in New Zealand as they learned 3ds Max and Unreal Engine 4.","С 2016 по 2022 год я работал фрилансером в 3D. Создавал модели украшений для американской ювелирной компании — для визуализации и 3D-печати литейных форм. Делал визуализации архитектуры и интерьеров для заказчиков и архитектурных студий. Три года курировал группы студентов новозеландской онлайн-школы ARCHI.Teach Graphic School, которые осваивали 3ds Max и Unreal Engine 4.")],
  ];
  const links3d = [
    ["/craft/3d/Andrei_Navrotskii_3D_Portfolio.pdf", t("Download portfolio (PDF, 4 MB)","Скачать портфолио (PDF, 4 МБ)")],
    ["https://drive.google.com/drive/folders/1a_vfr0zkpADTyIS0Xm_jBpP-li0Cqiw-?usp=sharing", t("More works on Google Drive","Другие работы на Google Диске")],
    ["https://youtube.com/playlist?list=PLSE6AxWnsFcjWIiPkw9Klq3axqkEi5OXK", t("Interior pipelines on YouTube","Интерьеры: процесс работы на YouTube")],
    ["https://youtube.com/playlist?list=PLSE6AxWnsFciJZOWD82PZfEWs85wzjLAF", t("Exterior pipelines on YouTube","Экстерьеры: процесс работы на YouTube")],
  ];
  return <main className="folio">
    <h1>{t("Craft","Ремесло")}</h1>
    <p className="max-w-2xl">{t("Long before stories and AI, I worked with my hands. This page collects some of those pieces.","Задолго до рассказов и ИИ я работал руками. Здесь собраны некоторые из этих работ.")}</p>
    {crafts.map(([id,title,copy]) => <section key={id} id={id} className="scroll-mt-28 mt-12">
      <h2>{title}</h2>
      <p className="max-w-2xl">{copy}</p>
      {id==="design" && <>
        <p className="mt-3 max-w-2xl text-sm text-warm-200/80">{t("Software","Программы")}: 3ds Max, Corona Renderer, V-Ray, Arnold, AutoCAD, Rhinoceros, Fusion 360, Unreal Engine 4, ZBrush, Adobe Photoshop.</p>
        <div className="filters mt-4">{links3d.map(([href,label]) => href.endsWith(".pdf")
          ? <a key={href} href={href} download>{label} ↓</a>
          : <a key={href} href={href}>{label} ↗</a>)}</div>
      </>}
      {id==="leather" ? <Gallery items={gallery(leather,"/craft/leather/",ru)} label={title}/> :
       id==="design" ? <Gallery items={gallery(design3d,"/craft/3d/",ru)} label={title}/> :
        <p className="mt-3 text-sm text-warm-200/60">{t("Photos coming soon.","Фотографии скоро появятся.")}</p>}
    </section>)}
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
