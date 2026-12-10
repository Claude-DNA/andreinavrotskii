import { redirect } from "next/navigation";
type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };
export default async function Page({ searchParams }: Props) {
  const { topic } = await searchParams;
  redirect((typeof topic === "string" ? "/articles?topic=" + encodeURIComponent(topic) : "/articles") + "#essays");
}
