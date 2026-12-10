"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { catalog, channel, lunarCover, lunarPath, playlist } from "../library";

export default function Navigation({ russian: ru }: { russian: boolean }) {
  const path = usePathname();
  const [open, setOpen] = useState("");
  const [pinned,setPinned] = useState("");
  const [mobile, setMobile] = useState(false);
  const [suffix, setSuffix] = useState("");
  const nav = useRef<HTMLElement>(null);
  const t = (en:string, rus:string) => ru ? rus : en;
  const projects = catalog(ru).filter(w => w.section === "projects");
  const menu: [string,string,[string,string][]][] = [
    ["/",t("Home","Главная"),[]],
    ["/writing",t("Writing","Тексты"),[
      ["/writing",t("All works","Все произведения")],
      ["/writing?type=stories",t("Short stories","Рассказы")],
      [lunarPath,t("Lunar Base","Лунная база")],
      ["/writing?type=novels",t("Novels","Романы")],
      ["/writing?type=screenplays",t("Screenplays","Сценарии")]]],
    ["/craft",t("Craft","Ремесло"),[
      ["/craft",t("All crafts","Всё ремесло")],
      ["/craft#dolls",t("Portrait dolls","Портретные куклы")],
      ["/craft/leather",t("Leatherwork","Изделия из кожи")],
      ["/craft#candles",t("Carved candles","Резные свечи")],
      ["/craft/3d",t("3D design","3D-дизайн")]]],
    ["/projects",t("Projects","Проекты"),[
      ["/projects",t("All projects","Все проекты")],
      ...["claude-dna","contextube","context-cloud","life-drive"].flatMap(slug => projects.filter(w => w.slug === slug))
        .map((w):[string,string] => [w.href, w.slug === "context-cloud" ? "Cloud Studio" : w.title]),
      ["/projects#other",t("Other projects","Другие проекты")]]],
    ["/articles",t("Articles","Статьи"),[
      ["/articles",t("All articles","Все статьи")],
      ["/articles#essays",t("Essays","Эссе")],
      ["/articles#learn",t("Educational articles","Познавательные статьи")],
      [playlist || "/articles#learn",t("AI 101 playlist","Плейлист AI 101")],
      [channel,t("YouTube channel","Канал на YouTube")]]],
    ["/about",t("About","Обо мне"),[
      ["/about",t("Biography","Биография")],
      ["/about#philosophy",t("How I work","Как я работаю")],
      ["/about#background",t("Professional background","Опыт работы")]]],
    ["/contact",t("Contact","Контакты"),[]]
  ];
  useEffect(() => {
    function update() {
      const legacy:Record<string,string> = {
        "#writing":"/writing", "#projects":"/projects", "#essays":"/articles#essays",
        "#learn":"/articles#learn", "#craft":"/craft", "#about":"/about", "#contact":"/contact",
        "#philosophy":"/about#philosophy", "#lunar-stories":lunarPath
      };
      const target = legacy[location.hash];
      if (path === "/" && target) location.replace(target);
      setSuffix(location.search + location.hash);
    }
    function outside(e:PointerEvent) {
      if (!nav.current?.contains(e.target as Node)) { setOpen(""); setMobile(false); }
    }
    update();
    window.addEventListener("hashchange",update);
    document.addEventListener("pointerdown",outside);
    return () => {
      window.removeEventListener("hashchange",update);
      document.removeEventListener("pointerdown",outside);
    };
  },[path]);
  const translated = path === "/writing/problemy-zakhvata" ? "/writing/peculiarities-of-planetary-conquest"
    : path === "/writing/peculiarities-of-planetary-conquest" ? "/writing/problemy-zakhvata" : path;
  const destination = (ru ? "https://andreinavrotskii.com" : "https://ru.andreinavrotskii.com") + translated + suffix;
  return <nav className="mast" ref={nav} aria-label={t("Main","Главное меню")}
    onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) { setOpen(""); setMobile(false); } }}
    onKeyDown={e => {
      if (e.key !== "Escape") return;
      nav.current?.querySelector<HTMLButtonElement>(open ? 'button[data-path="' + open + '"]' : ".toggle")?.focus();
      if (open) setOpen(""); else setMobile(false);
    }}>
    <div className="bar">
      <a className="monogram" href="/" aria-label={t("Andrei Navrotskii","Андрей Навроцкий")}>{ru ? "АН" : "AN"}</a>
      <button className="toggle" aria-expanded={mobile} onClick={() => {setMobile(!mobile);setOpen("");}}>
        {mobile ? t("Close","Закрыть") : t("Menu","Меню")}
      </button>
      <div className={"menu" + (mobile ? " expanded" : "")}>
        {menu.map(([url,label,links]) => <div className="groupNav" key={url}
          onPointerEnter={e => { if (e.pointerType==="mouse" && window.matchMedia("(min-width:961px)").matches) {setPinned("");setOpen(links.length ? url : "");} }}
          onPointerLeave={e => { if (e.pointerType==="mouse" && !mobile && !e.currentTarget.contains(document.activeElement)) setOpen(""); }}
          onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(""); }}>
          <a href={url} aria-current={path===url ? "page" : path.startsWith(url+"/") ? "location" : undefined}>{label}</a>
          {links.length>0 && <button aria-label={label} data-path={url} aria-expanded={open===url}
            onClick={e => {
              const close = open===url && (mobile || e.detail===0 || pinned===url);
              setOpen(close ? "" : url);
              setPinned(close ? "" : url);
            }}>⌄</button>}
          {open===url && <div className={"drop" + (url==="/writing" ? " wide" : "")}
            onClick={() => {setOpen("");setMobile(false);}}>
            <div>{links.map(([href,name]) => <a key={href} href={href}>{name}</a>)}</div>
            {url==="/writing" && <a href={lunarPath} className="feature">
              <img src={lunarCover} alt="" />
              <strong>{t("Stories from the Lunar Base","Рассказы с лунной базы")}</strong>
              {t("Meet the mechanics keeping the Moon running.","Знакомьтесь с механиками, на которых держится лунная база.")}
            </a>}
          </div>}
        </div>)}
      </div>
      <a className="switch" href={destination} hrefLang={ru?"en":"ru"}>{ru?"EN":"RU"}</a>
    </div>
  </nav>;
}
