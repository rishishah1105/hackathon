export function generateSummary(title: string) {
    const t = title.toLowerCase();
  
    if (t.includes("tutorial") || t.includes("learn")) {
      return "Practical learning resource covering core concepts and implementation ideas.";
    }
  
    if (t.includes("research") || t.includes("paper")) {
      return "Analytical resource focused on deeper technical insights and recent developments.";
    }
  
    if (t.includes("meme") || t.includes("random")) {
      return "Unexpected and exploratory content with potentially creative value.";
    }
  
    return "Curated resource identified as worth revisiting later.";
  }
  
  export function classifyMood(title: string) {
    const t = title.toLowerCase();
  
    if (t.includes("tutorial") || t.includes("learn")) return "Educational";
    if (t.includes("research") || t.includes("analysis")) return "High-Signal";
    if (t.includes("meme") || t.includes("weird")) return "Chaotic";
  
    return "High-Signal";
  }