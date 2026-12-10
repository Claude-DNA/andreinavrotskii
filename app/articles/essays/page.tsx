import { isRussianSite } from "../../site-language";
export async function generateMetadata() {
  return {title: await isRussianSite() ? "Эссе" : "Essays", alternates:{canonical:"/articles/essays"}};
}
export { Essays as default } from "../../library/IndexPages";
