import { NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(request: Request) {
  try {
    const { resumeText, jdText } = await request.json();

    if (!resumeText || !jdText) {
      return NextResponse.json(
        { error: "Resume aur Job Description dono zaroori hain." },
        { status: 400 }
      );
    }

    const systemPrompt = `You are an expert ATS (Applicant Tracking System) optimization engine. 
Analyze the provided Resume Text and Job Description (JD).
Provide a strict JSON response with the following keys. Do not include any markdown formatting, backticks, or conversational text outside the JSON.

{
  "match_percentage": (Integer between 0 and 100),
  "missing_keywords": ["keyword1", "keyword2"],
  "summary_critique": "A brief 2-3 sentence analysis of the resume's structural flaws relative to the JD.",
  "suggestions": ["Specific tip 1", "Specific tip 2"]
}`;

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `Resume:\n${resumeText}\n\nJob Description:\n${jdText}` }
      ],
      model: "llama-3.3-70b-versatile",
      response_format: { type: "json_object" },
    });

    const responseText = chatCompletion.choices[0]?.message?.content || "{}";
    const resultJson = JSON.parse(responseText);

    return NextResponse.json(resultJson);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Groq API se data fetch karne me koi masla hua hai." },
      { status: 500 }
    );
  }
}