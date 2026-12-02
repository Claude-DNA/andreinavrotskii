import { Reader, readerMetadata } from "../../library/Reader";
type Props = {params: Promise<{slug: string}>};
export async function generateMetadata({params}: Props) {
  return readerMetadata("writing", (await params).slug);
}
export default async function Page({params}: Props) {
  return <Reader section="writing" slug={(await params).slug} />;
}
