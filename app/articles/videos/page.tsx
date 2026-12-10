import { isRussianSite } from "../../site-language";
export async function generateMetadata() {
  return {title: await isRussianSite() ? "Видео" : "Videos", alternates:{canonical:"/articles/videos"}};
}
export { Videos as default } from "../../library/IndexPages";
