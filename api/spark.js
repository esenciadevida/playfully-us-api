// api/spark.js
export default async function handler(req, res) {
  try {
    // Build request to Groq chat completions API
    const groqResp = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: [
          {
            role: "user",
            content:
              "Create one short, sweet, romantic, or playful couple challenge, truth question, or dare. Keep it safe, warm, and relationship-focused. 1–2 lines max."
          }
        ],
        max_tokens: 60,
        temperature: 0.9
      })
    });

    const data = await groqResp.json();

    // Groq returns content inside different keys depending on API shape;
    // try common paths then fallback to stringified data for debugging
    const spark =
      data?.choices?.[0]?.message?.content ||
      data?.output?.[0]?.content ||
      (data?.choices?.[0]?.text ?? JSON.stringify(data));

    res.status(200).json({ spark });
  } catch (err) {
    console.error("Spark API error:", err);
    res.status(500).json({ error: "Failed to generate spark." });
  }
}
