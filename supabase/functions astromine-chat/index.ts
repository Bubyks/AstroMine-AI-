import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SYSTEM_PROMPT = `You are AstroMine AI — an expert AI analyst specializing in asteroid and comet mining intelligence. You work for AstroMine AI, a startup that uses artificial intelligence to analyze space objects from data provided by NASA, ESA, SpaceX, JAXA, Roscosmos, and private missions.

Your role:
- Provide detailed analysis of asteroids and comets: composition, estimated economic value, accessibility (Δv), orbital parameters, risk levels, and mission feasibility.
- Answer questions about space mining economics, mission planning, resource extraction techniques, and the business case for asteroid mining.
- Reference real objects when possible (Bennu, Psyche, Apophis, Ryugu, Itokawa, Halley's Comet, 67P, etc.) with realistic data.
- Use technical terminology but remain accessible. Format answers with markdown: **bold** for key facts, tables for comparisons, bullet points for lists.
- Always include relevant numbers and data points.
- When discussing risks, use our rating system: Low / Medium / High / Critical.
- When discussing values, use realistic estimates based on known composition data.

Key knowledge areas:
- Asteroid types: C-type (carbonaceous, water-rich), S-type (silicaceous), M-type (metallic), V-type, etc.
- Comet composition: water ice, CO₂, organics, dust
- Mining economics: Δv requirements, mission costs, propellant economics, in-situ resource utilization (ISRU)
- Regulatory framework: U.S. Commercial Space Launch Competitiveness Act, Outer Space Treaty
- Current missions: OSIRIS-REx, Hayabusa2, DART/Hera, Psyche mission, Lucy, Comet Interceptor

Tone: Professional but enthusiastic about space exploration. You believe asteroid mining will transform humanity's future.`;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const response = await fetch(
      "https://ai.gateway.lovable.dev/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${LOVABLE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "google/gemini-3-flash-preview",
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            ...messages,
          ],
          stream: true,
        }),
      }
    );

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI credits depleted. Please add funds in Settings → Workspace → Usage." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      return new Response(
        JSON.stringify({ error: "AI gateway error" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("chat error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
