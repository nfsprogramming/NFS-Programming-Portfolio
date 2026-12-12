const MAX_PROMPT_LENGTH = 1000;

export async function generatePortfolioContent(prompt: string): Promise<string> {
  const trimmed = prompt.trim();
  if (!trimmed) {
    return "Please enter a prompt first.";
  }
  if (trimmed.length > MAX_PROMPT_LENGTH) {
    return `Prompt is too long. Please keep it under ${MAX_PROMPT_LENGTH} characters.`;
  }

  try {
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt: trimmed }),
    });

    const data = await res.json().catch(() => null);

    if (!res.ok) {
      return data?.error || "Failed to generate content. Please try again.";
    }

    return data?.text || "No response was generated. Please try again.";
  } catch {
    return "Unable to reach the AI service. Please try again later.";
  }
}
