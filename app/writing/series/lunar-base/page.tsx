import { isRussianSite } from "../../../site-language";
export async function generateMetadata() {
  return {title: await isRussianSite() ? "Рассказы с лунной базы" : "Stories from the Lunar Base", alternates:{canonical:"/writing/series/lunar-base"}};
}
export { LunarBase as default } from "../../../library/IndexPages";
