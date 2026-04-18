import { supabase } from "@/lib/supabase";
import { classifyMood, generateSummary } from "@/lib/ai";
import { revalidatePath } from "next/cache";
import { ShelfViews } from "./ShelfViews";

export default async function Home() {

  async function saveLink(formData: FormData) {
    "use server";

    const url = String(formData.get("url") ?? "").trim();

    if (!url) return;

    const summary = generateSummary(url);
    const mood = classifyMood(url);

    const { data, error } = await supabase
      .from("links")
      .insert({
        user_id: "test-user",
        url: url,
        title: url,
        summary: summary,
        mood: mood,
        decay_score: 100,
        is_composted: false
      })
      .select();

    console.log("INSERT DATA:", data);
    console.log("INSERT ERROR:", error);

    if (error) {
      throw new Error(error.message);
    }

    revalidatePath("/");
  }

  const { data, error } = await supabase
    .from("links")
    .select("*");

  console.log(data);

  return (
    <div style={{ padding: "40px", minHeight: "100vh", background: "radial-gradient(circle at top, #1f2340 0%, #090b14 45%, #05060b 100%)", color: "#e7ebff" }}>
      <h1 style={{ marginBottom: "20px", letterSpacing: "0.5px" }}>SHELFLIFE Database Test</h1>

      <form action={saveLink} style={{ marginBottom: "24px" }}>
        <input
          type="url"
          name="url"
          placeholder="https://example.com"
          required
          style={{ marginRight: "8px", minWidth: "320px" }}
        />

        <button type="submit">
          Save Link
        </button>
      </form>

      {error && (
        <p>Database Error</p>
      )}

      <ShelfViews links={data ?? []} />

    </div>
  );
}