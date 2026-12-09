export default function Contact({ russian }: { russian: boolean }) {
  const email = "andreinavrotskii101@gmail.com";
  const links = [
    { label: russian ? "Сайт" : "Website", href: "https://andreinavrotskii.com", area: "left-[4%] top-[30%] w-[15%] h-[12%]" },
    { label: russian ? "Почта" : "Email", href: "mailto:" + email, area: "left-[72%] top-[40%] w-[27%] h-[14%]" },
    { label: "Instagram", href: "https://www.instagram.com/andreinavrotskii/", area: "left-[6%] top-[52%] w-[5%] h-[12%]" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/andreinavrotskii/", area: "left-[11.5%] top-[52%] w-[5%] h-[12%]" },
    { label: "YouTube", href: "https://www.youtube.com/@101Artificial-Intelligence", area: "left-[6%] top-[76%] w-[67%] h-[14%]" },
  ];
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
        <div className="mt-4 flex max-w-3xl flex-wrap gap-x-5 text-sm text-gold-400">
          {[...links, { label: "Telegram", href: "https://t.me/baldnewguy" }, { label: "GitHub", href: "https://github.com/Claude-DNA" }].map(link =>
            <a key={link.href} href={link.href} className="inline-flex min-h-11 items-center hover:underline">{link.label}</a>
          )}
        </div>
      </div>
    </section>
  );
}
