import { isRussianSite } from "../site-language";
export async function generateMetadata() {
  return {title: await isRussianSite() ? "Статьи" : "Articles", alternates:{canonical:"/articles"}};
}
export { Articles as default } from "../library/IndexPages";
