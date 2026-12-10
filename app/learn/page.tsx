import { isRussianSite } from "../site-language";
export async function generateMetadata() {
  return {title: await isRussianSite() ? "Познавательные статьи" : "Learn", alternates:{canonical:"/learn"}};
}
export { Learn as default } from "../library/IndexPages";
