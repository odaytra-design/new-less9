import { NextResponse } from "next/server";
import { getOpenAIClient, getModel } from "../../../../lib/openai";

function fallback(idea) {
  return {
    mode: "fallback",
    headline: `حوّل ${idea} إلى عرض أقوى وأوضح`,
    subheadline: `هذه صياغة أولية تساعدك تبدأ بسرعة، وتقدر تطورها لاحقًا إلى صفحة هبوط كاملة بشكل احترافي.`,
    benefits: [
      "يوضح الفكرة بسرعة",
      "يرتب الرسالة التسويقية",
      "يعطيك بداية قوية للصفحة"
    ],
    cta: "ابدأ الآن"
  };
}

export async function POST(req) {
  try {
    const { idea } = await req.json();

    if (!idea || !idea.trim()) {
      return NextResponse.json({ error: "اكتب فكرة أولًا" }, { status: 400 });
    }

    const client = getOpenAIClient();
    if (!client) {
      return NextResponse.json(fallback(idea));
    }

    const completion = await client.chat.completions.create({
      model: getModel(),
      temperature: 0.7,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            "You are a conversion-focused Arabic landing page copywriter. Return valid JSON only with keys: headline, subheadline, benefits, cta."
        },
        {
          role: "user",
          content: `Generate landing page copy in Arabic for this idea: ${idea}. Return JSON only. benefits must be an array of exactly 3 strings.`
        }
      ]
    });

    const raw = completion.choices?.[0]?.message?.content || "{}";
    const parsed = JSON.parse(raw);

    return NextResponse.json({
      mode: "openai",
      headline: parsed.headline || `عرض قوي لـ ${idea}`,
      subheadline: parsed.subheadline || "صياغة تسويقية مبدئية",
      benefits: Array.isArray(parsed.benefits) ? parsed.benefits.slice(0, 3) : ["ميزة 1", "ميزة 2", "ميزة 3"],
      cta: parsed.cta || "ابدأ الآن"
    });
  } catch (error) {
    return NextResponse.json(
      { error: error?.message || "Internal server error" },
      { status: 500 }
    );
  }
}
