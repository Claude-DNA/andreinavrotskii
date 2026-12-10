import { isRussianSite } from "../site-language";
export async function generateMetadata() {
  return {title: await isRussianSite() ? "Литература и сценарии" : "Writing", alternates:{canonical:"/writing"}};
}
export { Writing as default } from "../library/IndexPages";
