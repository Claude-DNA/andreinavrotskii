import { catalog, channel } from "./library";
import { Card } from "./library/IndexPages";
import { crafts } from "./library/crafts";
import type { Entry } from "./library";

export default function Home({russian:ru}:{russian:boolean}) {
  const works = catalog(ru);
  const count = (section:string) => works.filter(w => w.section===section).length;
  // "New on the site": nine cards mixed from every section.
  const lang = ru ? "ru" : "en";
  const byNewest = (a:Entry,b:Entry) => (b.date || "").localeCompare(a.date || "") || b.order-a.order;
  const withArt = (section:string) => works.filter(w => w.section===section && w.art && w.status !== "paused");
  const stories = withArt("writing").sort(byNewest);
  const writing = [stories.find(w => w.series), stories.find(w => !w.series && w.lang===lang)];
  const essays = withArt("essays").filter(w => !w.href.startsWith("http")).sort((a,b) => a.order-b.order).slice(0,2);
  const learn = withArt("learn").slice(0,1);
  const projects = ["claude-dna","contextube"].map(s => works.find(w => w.section==="projects" && w.slug===s));
  const craft:Entry[] = crafts.filter(c => c.slug==="leather" || c.slug==="3d").map(c => ({
    slug:c.slug, section:"craft", lang, title:ru ? c.title.ru : c.title.en, art:c.dir + c.photos[0].file + ".webp",
    date:null, order:0, category:"craft", status:"published", href:"/craft/" + c.slug,
  }));
  const kick = {writing:ru?"Рассказ":"Story", essays:ru?"Эссе":"Essay", learn:ru?"Статья":"Article", projects:ru?"Проект":"Project", craft:ru?"Ремесло":"Craft"} as Record<string,string>;
  const latest = [writing[0], projects[0], essays[0], craft[0], writing[1], learn[0], projects[1], essays[1], craft[1]]
    .filter((w):w is Entry => Boolean(w));
  const tiles = [
    ["writing",ru?"Литература":"Writing",ru?"Рассказы, романы и сценарии":"Stories, novels and screenplays",count("writing")],
    ["projects",ru?"Проекты":"Projects",ru?"От идеи до прототипа":"From idea to prototype",count("projects")],
    ["articles",ru?"Статьи":"Articles",ru?"Эссе и познавательные статьи об ИИ":"Essays and explainers on AI",count("essays")+count("learn")],
    ["craft",ru?"Ремесло":"Craft",ru?"Куклы, кожа, свечи и 3D":"Dolls, leather, candles and 3D",null],
    ["about",ru?"Обо мне":"About",ru?"Мой путь и принципы":"My background and principles",null]
  ];
  return <main className="folio welcome">
    <header className="introduction">
      <img src="/Images/portrait-centered-800.jpg" alt="" width="800" height="800"/>
      <div>
        <div className="accent tracking-wide mb-3">{ru?"Творение и творец":"Creature and Creator"}</div>
        <h1>{ru?"Андрей Навроцкий":"Andrei Navrotskii"}</h1>
        <p>{ru?"В творчестве мы созидаем себя — Fabricando Fabricamur. И каждый творец в ответе за то, что он создал и выпустил в мир.":"In creating, we shape ourselves — Fabricando Fabricamur. Every creator is responsible for what they make and send out into the world."}</p>
        <a className="accent" href="/about">{ru?"Подробнее обо мне →":"More about me →"}</a>
      </div>
    </header>
    <section>
      <h2>{ru?"С чего начать":"Start here"}</h2>
      <div className="doors">{tiles.map(([slug,title,copy,total])=>
        <a key={slug} href={"/"+slug}>
          <span className="headline">{title}</span>
          <sup>{total ?? "↗"}</sup>
          <small>{copy}</small>
        </a>)}</div>
    </section>
    <section>
      <h2>{ru?"Новое на сайте":"New on the site"}</h2>
      <div className="shelf">{latest.map(w => <Card key={w.section+w.href} w={w} ru={ru} kicker={kick[w.section]} brief/>)}</div>
    </section>
    <div className="reach">
      <a href="mailto:andreinavrotskii101@gmail.com">andreinavrotskii101@gmail.com</a>
      <a href={channel}>YouTube</a>
      <a href="https://www.instagram.com/andreinavrotskii/">Instagram</a>
      <a href="https://www.linkedin.com/in/andreinavrotskii/">LinkedIn</a>
      <a href="/contact">{ru?"Все контакты":"All contacts"} →</a>
    </div>
  </main>;
}
