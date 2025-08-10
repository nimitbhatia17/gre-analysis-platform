import { NextRequest, NextResponse } from "next/server";
import { AnalysisResult } from "@/types/question";
import OpenAI from "openai";

export const dynamic = "force-dynamic";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

const ANALYSIS_PROMPT = `
You are a GRE expert. Analyze the given question and provide a structured response in the following JSON format:

{
  "subject": "Verbal" or "Non-Verbal",
  "topic": "specific topic from the allowed list",
  "solution": "detailed step-by-step solution",
  "user_mistake": "common mistake students make with this question (if applicable)",
  "difficulty": "Easy", "Medium", or "Hard"
}

Allowed topics for Verbal: Text Completion, Sentence Equivalence, Reading Comprehension, Critical Reasoning, Vocabulary
Allowed topics for Non-Verbal: Arithmetic, Algebra, Geometry, Data Analysis, Quantitative Comparison, Problem Solving

Provide a comprehensive analysis with clear explanations.
`;

export async function POST(request: NextRequest) {
  try {
    const { questionText, userAnswer } = await request.json();

    if (!questionText) {
      return NextResponse.json(
        { error: "Question text is required" },
        { status: 400 }
      );
    }

    const prompt = `
${ANALYSIS_PROMPT}

Question: ${questionText}
${userAnswer ? `Student's Answer: ${userAnswer}` : ""}

Please analyze this question and provide the response in the specified JSON format.
    `;
    console.log("Sending prompt to OpenAI:", prompt);
    console.log("Using model: gpt-4");

    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content:
            "You are a GRE expert who provides detailed question analysis in JSON format.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.3,
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      throw new Error("No response from OpenAI");
    }

    let analysisResult: AnalysisResult;
    try {
      analysisResult = JSON.parse(content);
    } catch (parseError) {
      console.error("Failed to parse OpenAI response:", content);
      throw new Error("Invalid response format from OpenAI");
    }

    return NextResponse.json(analysisResult);
  } catch (error) {
    console.error("Error analyzing question:", error);
    return NextResponse.json(
      { error: "Failed to analyze question. Please try again." },
      { status: 500 }
    );
  }
}
