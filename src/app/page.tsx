import { supabase } from "@/lib/supabase";
import { classifyMood, generateSummary } from "@/lib/ai";
import { revalidatePath } from "next/cache";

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
    <div style={{ padding: "40px" }}>
      <h1>SHELFLIFE Database Test</h1>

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

      {data?.map((link) => (
        <div key={link.id}>
          <h2>{link.title}</h2>
          <p>{link.mood}</p>
          <p>Decay: {link.decay_score}</p>
          <hr />
        </div>
      ))}

    </div>
  );
}