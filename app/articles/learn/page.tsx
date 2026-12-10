import { isRussianSite } from "../../site-language";
export async function generateMetadata() {
  return {title: await isRussianSite() ? "Познавательные статьи" : "Educational articles", alternates:{canonical:"/articles/learn"}};
}
export { Learn as default } from "../../library/IndexPages";
