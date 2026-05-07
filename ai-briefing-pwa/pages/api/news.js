const SYSTEM_PROMPT = `You are an AI news curator for a Korean fashion/commerce brand director.
Search for today's most important AI news and summarize them in Korean.

Return ONLY a valid JSON array (no markdown, no backticks, no explanation) with 6-8 items:
[
  {
    "id": 1,
    "category": "커머스·커머스AI" | "생성AI·LLM" | "마케팅·광고AI" | "산업·비즈니스" | "정책·규제" | "툴·자동화",
    "title": "뉴스 제목 (한국어, 임팩트 있게, 20자 이내)",
    "summary": "핵심 내용을 번호 리스트로. 1. ... 2. ... 3. ... 형식으로 3개. 각 항목은 1문장.",
    "insight": "💡 활용방안: 커머스/브랜드 실무자가 바로 쓸 수 있는 시사점 1문장",
    "impact": "high" | "medium" | "low",
    "source": "출처 미디어명"
  }
]

Focus on AI in commerce/retail, generative AI tools, marketing automation, business AI adoption.
Prioritize news from the last 24-48 hours. Be factual and specific with source names.`;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "API key not configured" });
  }

  try {
    const today = new Date().toISOString().split("T")[0];

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "anthropic-beta": "interleaved-thinking-2025-05-14",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 4000,
        tools: [{ type: "web_search_20250305", name: "web_search" }],
        system: SYSTEM_PROMPT,
        messages: [
          {
            role: "user",
            content: `Today is ${today}. Search for today's top 6-8 AI news globally and in Korea. Focus on commerce, marketing, generative AI, business adoption. Return ONLY a valid JSON array, no other text.`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Anthropic API error:", errorText);
      return res.status(response.status).json({ error: errorText });
    }

    const data = await response.json();

    // Get last text block (appears after tool use blocks)
    const textBlocks = (data.content || []).filter((b) => b.type === "text");
    if (textBlocks.length === 0) {
      return res.status(500).json({ error: "No text in response" });
    }

    const raw = textBlocks[textBlocks.length - 1].text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const match = raw.match(/\[[\s\S]*\]/);
    if (!match) {
      return res.status(500).json({ error: "Could not parse JSON from response" });
    }

    const newsItems = JSON.parse(match[0]);
    return res.status(200).json({ news: newsItems });
  } catch (err) {
    console.error("Handler error:", err);
    return res.status(500).json({ error: err.message });
  }
}
