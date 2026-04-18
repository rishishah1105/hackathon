import { supabase } from "@/lib/supabase";

export default async function Home() {

  const { data, error } = await supabase
    .from("links")
    .select("*");

  console.log(data);

  return (
    <div style={{padding:"40px"}}>
      <h1>SHELFLIFE Database Test</h1>

      {error && (
        <p>Database Error</p>
      )}

      {data?.map((link) => (
        <div key={link.id}>
          <h2>{link.title}</h2>
          <p>{link.mood}</p>
          <p>Decay: {link.decay_score}</p>
          <hr/>
        </div>
      ))}
    </div>
  )
}