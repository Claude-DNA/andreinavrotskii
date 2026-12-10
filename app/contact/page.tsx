import { isRussianSite } from "../site-language";
export async function generateMetadata() {
  return {title: await isRussianSite() ? "Контакты" : "Contact", alternates:{canonical:"/contact"}};
}
import Contact from "../components/Contact";

export default async function Page() {
  return <main><Contact russian={await isRussianSite()}/></main>;
}
