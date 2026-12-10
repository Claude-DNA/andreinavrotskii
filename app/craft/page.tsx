import { isRussianSite } from "../site-language";
export async function generateMetadata() {
  return {title: await isRussianSite() ? "Ремесло" : "Craft", alternates:{canonical:"/craft"}};
}
export { CraftOverview as default } from "../library/IndexPages";
