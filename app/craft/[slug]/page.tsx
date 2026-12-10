import { isRussianSite } from "../../site-language";
import { crafts } from "../../library/crafts";
import { CraftPage } from "../../library/IndexPages";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const c = crafts.find(c => c.slug === slug);
  const ru = await isRussianSite();
  return { title: c ? (ru ? c.title.ru : c.title.en) : "", alternates: { canonical: "/craft/" + slug } };
}

export default async function Page({ params }: Props) {
  return <CraftPage slug={(await params).slug} />;
}
