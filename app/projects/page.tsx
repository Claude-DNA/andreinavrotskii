import { isRussianSite } from "../site-language";
export async function generateMetadata() {
  return {title: await isRussianSite() ? "Проекты" : "Projects", alternates:{canonical:"/projects"}};
}
export { Projects as default } from "../library/IndexPages";
