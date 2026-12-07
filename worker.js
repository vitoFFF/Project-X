const ALLOWED_MODELS = new Set([
  "@cf/google/gemma-4-26b-a4b-it",
  "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
  "@cf/zai-org/glm-4.7-flash",
  "@cf/meta/llama-3.1-8b-instruct"
]);

const DEFAULT_MODEL = "@cf/google/gemma-4-26b-a4b-it";

const SEED_COMMUNITY = {
  votes: {
    hassabis_2028_agi: { agree: 184, bs: 92 },
    hassabis_2028_sec: { agree: 211, bs: 64 },
    hinton_2027_crisis: { agree: 146, bs: 238 },
    hinton_2029_control: { agree: 162, bs: 189 },
    sutskever_2029_cont: { agree: 227, bs: 51 },
    lecun_2030_jepa: { agree: 195, bs: 112 },
    bengio_2029_sci: { agree: 173, bs: 77 },
    kurzweil_2029_turing: { agree: 134, bs: 265 },
    kurzweil_2045_sing: { agree: 158, bs: 294 },
    musk_2028_optimus: { agree: 129, bs: 318 },
    wolfram_2028_bugs: { agree: 204, bs: 49 }
  },
  nominees: [
    {
      id: "nom_altman_2025",
      name: "Sam Altman",
      role: { ge: "OpenAI-ს ხელმძღვანელი", en: "OpenAI CEO" },
      domain: "ai",
      yearMade: 2025,
      target: "2027–2028",
      quote: {
        ge: "რამდენიმე წელში AI აგენტები უკვე შეძლებენ კომპანიებში დამოუკიდებელ თანამშრომლებად მუშაობას და სამეცნიერო აღმოჩენების გაკეთებას.",
        en: "Within a couple years AI agents will join companies as virtual coworkers and make novel scientific discoveries."
      },
      sourceUrl: "https://blog.samaltman.com/",
      upvotes: 42,
      agree: 89,
      bs: 67
    },
    {
      id: "nom_amodei_2026",
      name: "Dario Amodei",
      role: { ge: "Anthropic-ის თანადამფუძნებელი (Claude)", en: "Anthropic Co-founder & CEO" },
      domain: "science",
      yearMade: 2025,
      target: "2027–2030",
      quote: {
        ge: "AI მომდევნო 5–7 წელიწადში 50–100 წლის სამედიცინო პროგრესს გაივლის და მძიმე დაავადებების უმეტესობას დაამარცხებს.",
        en: "AI will compress 50–100 years of biological and medical progress into the next 5–7 years, defeating most major diseases."
      },
      sourceUrl: "https://darioamodei.com/machines-of-loving-grace",
      upvotes: 65,
      agree: 121,
      bs: 43
    }
  ]
};

async function readCommunity(env) {
  if (env.COMMUNITY_KV) {
    try {
      const raw = await env.COMMUNITY_KV.get("community_state_v2");
      if (raw) return JSON.parse(raw);
    } catch (_) {}
  }
  return structuredClone(SEED_COMMUNITY);
}

async function writeCommunity(env, state) {
  if (env.COMMUNITY_KV) {
    try {
      await env.COMMUNITY_KV.put("community_state_v2", JSON.stringify(state));
    } catch (_) {}
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS" && url.pathname.startsWith("/api/")) {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type"
        }
      });
    }

    if (url.pathname === "/api/ai-status") {
      return Response.json({
        configured: Boolean(env.AI),
        edge: true,
        model: DEFAULT_MODEL
      });
    }

    if (url.pathname === "/api/ai" && request.method === "POST") {
      if (!env.AI) {
        return Response.json({ ok: false, configured: false, error: "Workers AI binding not attached" }, { status: 200 });
      }
      const body = await request.json().catch(() => ({}));
      const task = String(body.task || "");
      const payload = body.payload || {};
      const model = ALLOWED_MODELS.has(body.model) ? body.model : DEFAULT_MODEL;

      const langRule = payload.lang === "en"
        ? "Reply in clear, natural everyday English."
        : "Reply ONLY in fluent, natural everyday Georgian (ქართული ენა).";
      const toneRule = payload.roast
        ? "Use witty, funny, sharp roast humor."
        : "Keep it crisp, friendly, and easy for any non-technical person.";

      const sys = `You are a plain-language foresight analyst who translates tech predictions for normal people. ${langRule} ${toneRule} Output strictly valid JSON with no markdown.`;
      let usr = "";

      if (task === "bs_detector") {
        usr = `Analyze this claim/headline: "${payload.claim || ""}".\n` +
          `Known track records: Sutskever 100%, Hassabis 88%, Wolfram 83%, Bengio 75%, Kurzweil 70%, LeCun 67%, Hinton 63% (missed 2016 radiologists), Musk 50% (missed 2020 robotaxis & 2025 AGI).\n` +
          `Return JSON: {"hypeScore": integer 0-99, "verdictTitle": "short punchy verdict", "closestMatch": "name + %", "explanation": "2-3 plain everyday sentences"}.`;
      } else if (task === "messenger_clash") {
        usr = `Write a lively 4-message Messenger/WhatsApp argument between ${payload.personA} and ${payload.personB} on "${payload.topic}".\n` +
          `${payload.personA} stance: ${payload.stanceA}. Past misses: ${JSON.stringify(payload.missesA || [])}.\n` +
          `${payload.personB} stance: ${payload.stanceB}. Past misses: ${JSON.stringify(payload.missesB || [])}.\n` +
          `Return JSON: {"messages":[{"side":"A","text":"..."},{"side":"B","text":"..."},{"side":"A","text":"..."},{"side":"B","text":"..."}]}.`;
      } else if (task === "what_if") {
        usr = `${payload.person} predicted: "${payload.prediction}" (Outcome: ${payload.outcome}).\n` +
          `Explain in 2-3 clear sentences what happens if someone working as "${payload.profession}" listened to this prediction.\n` +
          `Return JSON: {"text":"..."}.`;
      } else if (task === "nominate_simplify") {
        usr = `Simplify this public prediction by ${payload.name} (${payload.target}): "${payload.quote}".\n` +
          `Return JSON: {"simplifiedGe":"plain everyday Georgian","simplifiedEn":"plain everyday English","domain":"ai|science|safety|robotics"}.`;
      } else {
        return Response.json({ ok: false, error: "Unknown AI task" }, { status: 400 });
      }

      try {
        const res = await env.AI.run(model, {
          messages: [
            { role: "system", content: sys },
            { role: "user", content: usr }
          ],
          temperature: task === "messenger_clash" ? 0.72 : 0.4,
          max_tokens: 550
        });
        const raw = String(res.response || (res.choices && res.choices[0] && res.choices[0].message && res.choices[0].message.content) || "")
          .replace(/<think>[\s\S]*?<\/think>/gi, "")
          .replace(/^```(?:json)?|```$/gm, "")
          .trim();
        const m = raw.match(/\{[\s\S]*\}/);
        let parsed = { text: raw };
        if (m) {
          try { parsed = JSON.parse(m[0]); } catch (_) {}
        }
        return Response.json({
          ok: true,
          configured: true,
          edge: true,
          model,
          provider: `Cloudflare Workers AI (${model.split("/").pop()})`,
          ...parsed
        });
      } catch (err) {
        return Response.json({ ok: false, configured: true, error: String(err) }, { status: 500 });
      }
    }

    if (url.pathname === "/api/community" && request.method === "GET") {
      const state = await readCommunity(env);
      return Response.json(state);
    }

    if (url.pathname === "/api/vote" && request.method === "POST") {
      const { pid, choice, prev } = await request.json().catch(() => ({}));
      const state = await readCommunity(env);
      if (pid && (choice === "agree" || choice === "bs")) {
        const entry = state.votes[pid] || (state.votes[pid] = { agree: 15, bs: 9 });
        if ((prev === "agree" || prev === "bs") && prev !== choice) {
          entry[prev] = Math.max(0, (entry[prev] || 0) - 1);
        }
        entry[choice] = (entry[choice] || 0) + 1;
        await writeCommunity(env, state);
      }
      return Response.json({ ok: true, votes: state.votes });
    }

    if (url.pathname === "/api/nominate" && request.method === "POST") {
      const item = await request.json().catch(() => ({}));
      const state = await readCommunity(env);
      if (item && item.name) {
        state.nominees.unshift(item);
        await writeCommunity(env, state);
      }
      return Response.json({ ok: true, nominees: state.nominees });
    }

    if (url.pathname === "/api/nominate-vote" && request.method === "POST") {
      const { id, action, prev } = await request.json().catch(() => ({}));
      const state = await readCommunity(env);
      const nom = (state.nominees || []).find(n => n.id === id);
      if (nom) {
        if (action === "upvote") nom.upvotes = (nom.upvotes || 0) + 1;
        else if (action === "agree" || action === "bs") {
          if ((prev === "agree" || prev === "bs") && prev !== action) {
            nom[prev] = Math.max(0, (nom[prev] || 0) - 1);
          }
          nom[action] = (nom[action] || 0) + 1;
        }
        await writeCommunity(env, state);
      }
      return Response.json({ ok: true });
    }

    if (url.pathname === "/index.html" && env.ASSETS) {
      const rootUrl = new URL("/", url);
      return env.ASSETS.fetch(new Request(rootUrl.toString(), {
        method: request.method === "HEAD" ? "HEAD" : "GET",
        headers: request.headers
      }));
    }

    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }
    return new Response("Not Found", { status: 404 });
  }
};
