import { redirect, notFound } from "next/navigation";
import connectDb from "@/lib/db";
import Url from "@/models/url";

export default async function RedirectPage(props: { params: Promise<{ code: string }> }) {
  const { code } = await props.params;

  console.log("--- Redirect Page ---");
  console.log(`Looking for code: ${code}`);

  if (!code) notFound();
  await connectDb();

  const doc = await Url.findOne({ shortenedUrl: code });

  console.log("Database query complete.");
  console.log(doc ? `Found doc: ${doc.url}` : `No document found for code: ${code}`);

  if (!doc) notFound();

  console.log(`Redirecting to: ${doc.url}`);

  redirect(doc.url);
}

export const dynamic = "force-dynamic"; 
export const revalidate = 0; 
