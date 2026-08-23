import { redirect } from "next/navigation";

export default async function LegacyCookiePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  redirect(`/collection/havreflarn/${slug}`);
}
