import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: "https://api.deepseek.com/v1" });
  const { companyName, industry, employeeCount, csrBudget, focusAreas } = await req.json();

  const prompt = `You are a corporate social responsibility (CSR) strategy expert. Design a comprehensive, strategic CSR program for:

Company: ${companyName || "N/A"}
Industry: ${industry || "N/A"}
Employee Count: ${employeeCount || "N/A"}
Annual CSR Budget: ${csrBudget || "N/A"}
Focus Areas: ${focusAreas || "N/A"}

Create a complete CSR program design including:
1. CSR Vision & Strategy (how CSR supports business goals and brand)
2. materiality Assessment (which issues matter most for ${industry || "your industry"} and stakeholders)
3. Program Architecture (grants, employee giving, volunteerism, pro bono, cause marketing — what's right for budget/size)
4. Focus Area Programs (detailed design for each of: ${focusAreas || "the focus areas you identified"})
5. Employee Engagement Strategy (how to involve employees — volunteer days, giving campaigns, skills-based pro bono)
6. Budget Allocation (how to distribute ${csrBudget || "your CSR budget"} across programs)
7. Nonprofit Partner Selection Criteria & Shortlist
8. Measurement & Reporting Framework (ESG metrics, GRI standards alignment)
9. CSR Communications & Stakeholder Engagement Plan
10. Year 1 Implementation Roadmap

Be specific based on company size and budget. Align CSR with business strategy and stakeholder expectations.`;

  const completion = await openai.chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], max_tokens: 2000, temperature: 0.7 });
  return NextResponse.json({ result: completion.choices[0].message.content });
}
