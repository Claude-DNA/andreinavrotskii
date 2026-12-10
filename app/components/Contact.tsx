export default function Contact({ russian }: { russian: boolean }) {
  const email = "andreinavrotskii101@gmail.com";
  const links = [
    { label: russian ? "Сайт" : "Website", href: "https://andreinavrotskii.com", area: "left-[4%] top-[30%] w-[15%] h-[12%]" },
    { label: russian ? "Почта" : "Email", href: "mailto:" + email, area: "left-[72%] top-[40%] w-[27%] h-[14%]" },
    { label: "Instagram", href: "https://www.instagram.com/andreinavrotskii/", area: "left-[6%] top-[52%] w-[5%] h-[12%]" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/andreinavrotskii/", area: "left-[11.5%] top-[52%] w-[5%] h-[12%]" },
    { label: "YouTube", href: "https://www.youtube.com/@101Artificial-Intelligence", area: "left-[6%] top-[76%] w-[67%] h-[14%]" },
  ];
  const notes = russian
    ? ["Главная страница","Письма и предложения о сотрудничестве","Фотографии и иллюстрации","Профессиональные контакты","Видео об искусственном интеллекте","Личные сообщения","Код и эксперименты"]
    : ["Visit the homepage","Letters and collaboration proposals","Photos and illustrations","Professional connections","Videos about artificial intelligence","Direct messages","Code and experiments"];
  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="section-container">
        <h2 className="section-heading">
          <span className="gold-accent">{russian ? "Как" : "Get"}</span>{russian ? " связаться со мной" : " in Touch"}
        </h2>
        <div className="relative max-w-3xl overflow-hidden rounded-lg">
          <img className="block h-auto w-full" src="/contact-card-101.webp" width="1005" height="539"
            alt={russian ? "Контактная карточка. Сайт andreinavrotskii.com, почта " + email + ", Instagram и LinkedIn — andreinavrotskii. YouTube — @101Artificial-Intelligence." : "Contact card. Website andreinavrotskii.com, email " + email + ", Instagram and LinkedIn handle andreinavrotskii. YouTube @101Artificial-Intelligence."} />
          {links.map(link => <a key={link.href} href={link.href} aria-label={link.label}
            className={"absolute hidden rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-black sm:block " + link.area} />)}
        </div>
        <div className="mt-8 grid max-w-3xl sm:grid-cols-2 gap-x-8">
          {[...links, { label: "Telegram", href: "https://t.me/baldnewguy" }, { label: "GitHub", href: "https://github.com/Claude-DNA" }].map((link,i) =>
            <a key={link.href} href={link.href} className="entry accent hover:underline">
              {i===1 ? email : link.label}
              <span className="block text-sm text-warm-200 mt-1">{notes[i]}</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
