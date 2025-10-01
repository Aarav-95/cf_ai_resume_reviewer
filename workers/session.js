export class Session {
  constructor(state, env) {
    this.state = state;
    this.env = env;
    this.history = [];
  }

  async fetch(request) {
    const body = await request.json();
    const { resumeText } = body;

    // Keep all versions in memory
    this.history.push({ resume: resumeText });

    // Build prompt for better resume analysis
    const prompt = `You are an expert resume reviewer. Analyze this resume and provide specific, actionable feedback.

Provide feedback in this exact format:

**RESUME ANALYSIS**

**STRENGTHS:**
- [List 2-3 specific strengths with examples from their resume]

**CRITICAL ISSUES:**
- [List 2-3 major problems that need immediate attention]

**SPECIFIC IMPROVEMENTS:**
- [Provide 3-4 concrete, actionable suggestions with examples]

**OVERALL RATING:** [Rate 1-10 and explain why]

**PRIORITY ACTIONS:** [List top 3 things to fix first]

Resume to analyze:
"${resumeText}"`;

    // Call Cloudflare Workers AI (Llama model)
    const aiRes = await this.env.AI.run("@cf/meta/llama-2-7b-chat-fp16", {
      prompt: prompt,
      max_tokens: 800,
    });

    const feedback = aiRes.response || aiRes.output_text || "Unable to generate feedback";

    this.history[this.history.length - 1].feedback = feedback;

    return new Response(JSON.stringify({ feedback, history: this.history }), {
      headers: { "Content-Type": "application/json" },
    });
  }
}
