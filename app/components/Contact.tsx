import ContactForm from "./ContactForm";

export default function Contact({ russian }: { russian: boolean }) {
  const email = "andreinavrotskii101@gmail.com";
  // Shown in two rows: YouTube | X, LinkedIn | Instagram. Set xUrl to Andrei's X profile to show the X card.
  const xUrl = "https://x.com/AndreiNavrotski";
  const youtube = { label: "YouTube", text: "YouTube", href: "https://www.youtube.com/@101Artificial-Intelligence", area: "left-[6%] top-[76%] w-[67%] h-[14%]",
      note: russian ? "Видео об искусственном интеллекте" : "Videos about artificial intelligence" };
  const x = { label: "X", text: "X", href: xUrl, area: "",
      note: russian ? "Короткие заметки и новости" : "Short notes and news" };
  const linkedin = { label: "LinkedIn", text: "LinkedIn", href: "https://www.linkedin.com/in/andreinavrotskii/", area: "left-[11.5%] top-[52%] w-[5%] h-[12%]",
      note: russian ? "Профессиональные контакты" : "Professional connections" };
  const instagram = { label: "Instagram", text: "Instagram", href: "https://www.instagram.com/andreinavrotskii/", area: "left-[6%] top-[52%] w-[5%] h-[12%]",
      note: russian ? "Фотографии и иллюстрации" : "Photos and illustrations" };
  const links = [youtube, ...(xUrl ? [x] : []), linkedin, instagram];
  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="section-container">
        <h2 className="section-heading">
          <span className="gold-accent">{russian ? "Как" : "Get"}</span>{russian ? " связаться со мной" : " in Touch"}
        </h2>
        <div className="relative max-w-3xl overflow-hidden rounded-lg">
          <img className="block h-auto w-full" src="/contact-card-101.webp" width="1005" height="539"
            alt={russian ? "Контактная карточка. Сайт andreinavrotskii.com, почта " + email + ", Instagram и LinkedIn — andreinavrotskii. YouTube — @101Artificial-Intelligence." : "Contact card. Website andreinavrotskii.com, email " + email + ", Instagram and LinkedIn handle andreinavrotskii. YouTube @101Artificial-Intelligence."} />
          {links.filter(link => link.area).map(link => <a key={link.href} href={link.href} aria-label={link.label}
            className={"absolute hidden rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-black sm:block " + link.area} />)}
        </div>
        <div className="mt-8 grid max-w-3xl sm:grid-cols-2 gap-x-8">
          {links.map(link =>
            <a key={link.href} href={link.href} className="entry accent hover:underline">
              {link.text}
              <span className="block text-sm text-warm-200 mt-1">{link.note}</span>
            </a>
          )}
        </div>
        <ContactForm russian={russian} email={email} />
      </div>
    </section>
  );
}
