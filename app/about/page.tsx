import { isRussianSite } from "../site-language";
export async function generateMetadata() {
  return {title: await isRussianSite() ? "Обо мне" : "About", alternates:{canonical:"/about"}};
}
import About from "../components/About";
import Philosophy from "../components/Philosophy";

export default async function Page() {
  const ru = await isRussianSite();
  const timeline = ru ? [
    ["Ремесло","Мастерская портретной куклы, работа с кожей и резные свечи."],
    ["Управление","Более пятнадцати лет в руководящих должностях. Две компании и два региональных филиала с нуля."],
    ["3D-дизайн","2016–2022. Модели украшений для американской ювелирной компании, визуализация архитектуры и интерьеров, кураторство в онлайн-школе ARCHI.Teach Graphic School."],
    ["Сегодня","Работа в крупной производственной компании. Рассказы, исследования ИИ и совместная работа с ИИ над прототипами."]
  ] : [
    ["Craft","A portrait doll studio, leatherwork and carved candles."],
    ["Management","Over fifteen years in leadership, including launching and running two companies and two regional branches."],
    ["3D design","2016–2022. Jewellery models for an American jewellery company, architectural and interior visualisation, and supervising students at ARCHI.Teach Graphic School."],
    ["Today","Work at a large manufacturing company. Fiction, independent AI research and building prototypes with AI."]
  ];
  return <main className="bio">
    <About russian={ru}/>
    <Philosophy russian={ru}/>
    <section id="background" className="section-container">
      <h2 className="section-heading">{ru?"Опыт работы":"Professional background"}</h2>
      <ol className="shelf">{timeline.map(([title,copy])=><li key={title} className="entry"><strong className="accent">{title}</strong><p className="mt-3">{copy}</p></li>)}</ol>
    </section>
  </main>;
}
