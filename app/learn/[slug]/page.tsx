import { Reader, readerMetadata } from "../../library/Reader";
type Props = {params: Promise<{slug: string}>};
export async function generateMetadata({params}: Props) {
  return readerMetadata("learn", (await params).slug);
}
export default async function Page({params}: Props) {
  return <Reader section="learn" slug={(await params).slug} />;
}
