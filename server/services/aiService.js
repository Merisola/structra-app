export const callAIService = async (prompt, config = {}) => {
  const model = config.model || "llama-3.3-70b-versatile";

  const response = await fetch(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify({
        model: model,
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" }, // Forces structured output
        temperature: config.temperature || 0.7,
      }),
    },
  );

  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.error?.message || "Groq Inference Error");
  }

  const content = result.choices[0].message.content;

  try {
    // Defensive parsing: remove any potential markdown backticks just in case
    const cleanContent = content.replace(/```json|```/g, "").trim();
    return JSON.parse(cleanContent);
  } catch (e) {
    console.error("Failed to parse AI response:", content);
    throw new Error("The Architect returned an unreadable blueprint.");
  }
};
