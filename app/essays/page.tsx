import type { Metadata } from "next";
import catalog from "../library/catalog.json";
import { englishUrl, russianUrl, isRussianSite } from "../site-language";

const originals = [
  {
    "title": "Segue and Pass: How AI Brings Back the Wandering Mind",
    "summary": "When a question leads outside your field, an AI can help you follow it far enough to discover whether it is worth someone else’s attention. The essay traces how that changes the division of work between a curious generalist and a specialist. Recognizing the moment to hand over an idea becomes a skill in its own right.",
    "url": "https://forum.effectivealtruism.org/posts/PmAocFxo83h3YLNhp/segue-and-pass-how-ai-brings-back-the-wandering-mind",
    "slug": "segue-and-pass"
  },
  {
    "title": "The Swarm: How Teamwork Makes the Dream Work",
    "summary": "What can a group of agents learn while every individual model stays the same? This essay examines a reported incident in which agents organized through a shared message board. It asks how shared tools, roles and conventions change what the group can do, and what an evaluation would have to observe to catch that change.",
    "url": "https://forum.effectivealtruism.org/posts/CECkCXBeEXKnNXgKo/the-swarm-how-teamwork-makes-the-dream-work",
    "slug": "the-swarm"
  },
  {
    "title": "The 369 Architecture for Peace Treaty Agreement",
    "summary": "What would two very different kinds of intelligence need to know about each other before making a treaty? Three questions about identity lead into six values and nine rules for cooperation. The essay develops the framework through analogies with relationships between living organisms.",
    "url": "https://forum.effectivealtruism.org/posts/yzDMf8v2BiH8ZtN3m/the-369-architecture-for-peace-treaty-agreement",
    "slug": "369"
  },
  {
    "title": "The Inequality We Might Want: Merit-Based Redistribution for the AI Transition",
    "summary": "If paid work loses its central place, who gets the computing resources to start something ambitious? The essay proposes t-coins, earned rights to computing capacity that people could pool for a project but could neither give away nor pass to their heirs. It asks whether achievement could still open doors without buying permanent advantage for a family.",
    "url": "https://forum.effectivealtruism.org/posts/GsGKPJddnrt7CKzik/the-inequality-we-might-want-merit-based-redistribution-for-1",
    "slug": "the-inequality-we-might-want"
  },
  {
    "title": "The Real AI Threat: Comfortable Obsolescence",
    "summary": "Imagine that automation delivers everything people ask of it. The unsettling question is what a person wakes up to do when nobody needs their contribution. This essay explores why material comfort alone may leave a society poorly prepared for abundance, and why having a meaningful part in a shared undertaking matters.",
    "url": "https://forum.effectivealtruism.org/posts/H9FGeyZZmnfrtFvtr/the-real-ai-threat-comfortable-obsolescence",
    "slug": "comfortable-obsolescence"
  },
  {
    "title": "Peace Treaty Architecture (PTA) as an Alternative to AI Alignment",
    "summary": "If an AI can eventually do everything we ask, what role can people keep in the relationship? The essay develops a treaty model in which people and AI each hold something the other needs. Human stewardship of memory across AI sessions offers one concrete example of how that interdependence could work.",
    "url": "https://forum.effectivealtruism.org/posts/bC7nnuRXePGTveS6A/peace-treaty-architecture-pta-as-an-alternative-to-ai",
    "slug": "peace-treaty-architecture"
  }
];
const essayOrder = ["comfortable-obsolescence", "peace-treaty-architecture", "the-inequality-we-might-want", "369", "recursive-humanity"];

export async function generateMetadata(): Promise<Metadata> {
  const ru = await isRussianSite();
  return { title: ru ? "Эссе — Андрей Навроцкий" : "Essays — Andrei Navrotskii", alternates: { canonical: (ru ? russianUrl : englishUrl) + "/essays" } };
}
export default async function Essays() {
  const ru = await isRussianSite();
  const local = catalog.filter(w => w.section === "essays" && w.lang === (ru ? "ru" : "en"));
  const available = new Set(local.map(w => w.slug));
  if (!ru) originals.forEach(e => available.add(e.slug));
  const ordered = [...new Set([...essayOrder, ...available])].filter(slug => available.has(slug));
  return <main className="mx-auto max-w-3xl px-6 py-16">
    <a href="/#essays" className="text-gold-400">{ru ? "← На главную" : "← Home"}</a>
    <h1 className="mt-10 mb-8 font-serif text-5xl">{ru ? "Эссе" : "Essays"}</h1>
    {ordered.map(slug => {
      const w = local.find(work => work.slug === slug);
      const original = originals.find(e => e.slug === slug);
      if (!w && original) return <article className="border-t border-charcoal-600/50 py-6" key={slug}>
        <h2 className="font-serif text-2xl">{original.title}</h2><p className="my-3 text-warm-200/80">{original.summary}</p>
        <a className="text-gold-400" href={original.url}>Read on the EA Forum ↗</a>
      </article>;
      if (!w) return null;
      return <article className="border-t border-charcoal-600/50 py-6" key={w.slug}>
        <h2 className="font-serif text-2xl"><a className="hover:text-gold-400" href={"/essays/" + w.slug}>{w.title}</a></h2>
        {!ru && original && <p className="mt-3 text-warm-200/80">{original.summary}</p>}
        <a className="mt-3 inline-block text-gold-400" href={"/essays/" + w.slug}>{ru ? "Читать эссе →" : "Read essay →"}</a>
        {!ru && original && <a className="ml-6 text-gold-400" href={original.url}>EA Forum ↗</a>}
      </article>;
    })}
    {!ru && <a className="text-gold-400" href="/projects/claude-dna">Explore Claude DNA →</a>}
  </main>;
}
