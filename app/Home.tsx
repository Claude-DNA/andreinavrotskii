import { catalog, channel } from "./library";
import { Shelf } from "./library/IndexPages";

export default function Home({russian:ru}:{russian:boolean}) {
  const works = catalog(ru);
  const count = (section:string) => works.filter(w => w.section===section).length;
  const latest = works.filter(w => w.date && w.status !== "paused")
    .sort((a,b) => (b.date || "").localeCompare(a.date || "") || b.order-a.order).slice(0,3);
  const tiles = [
    ["writing",ru?"Литература":"Writing",ru?"Рассказы, романы и сценарии":"Stories, novels and screenplays",count("writing")],
    ["projects",ru?"Проекты":"Projects",ru?"От идеи до прототипа":"From idea to prototype",count("projects")],
    ["articles",ru?"Статьи":"Articles",ru?"Эссе и познавательные статьи об ИИ":"Essays and explainers on AI",count("essays")+count("learn")],
    ["craft",ru?"Ремесло":"Craft",ru?"Куклы, кожа и резные свечи":"Dolls, leather and carved candles",null],
    ["about",ru?"Обо мне":"About",ru?"Мой путь и принципы":"My background and principles",null]
  ];
  return <main className="folio welcome">
    <header className="introduction">
      <img src="/Images/portrait-smile-800.jpg" alt="" width="800" height="800"/>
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
      <Shelf items={latest} ru={ru}/>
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
