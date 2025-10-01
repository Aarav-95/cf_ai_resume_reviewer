import { Session } from './session.js';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/review" && request.method === "POST") {
      const body = await request.json();
      const { resumeText, sessionId } = body;

      // Use Durable Object for session memory
      const id = env.SESSION.idFromName(sessionId);
      const session = env.SESSION.get(id);

      return await session.fetch(url.toString(), {
        method: "POST",
        body: JSON.stringify({ resumeText }),
      });
    }

    return new Response("Not found", { status: 404 });
  }
}

export { Session };
