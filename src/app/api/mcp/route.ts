import { NextRequest, NextResponse } from "next/server";
import { MCP_TOOLS } from "@/lib/mcp-tools";
import { rateLimit, getClientIP } from "@/lib/rate-limit";

// ============================================================================
// LIGHTWEIGHT MCP-STYLE ENDPOINT
// Advertised by /.well-known/mcp/server-card.json (SEP-1649). Accepts two
// simple JSON methods so out-of-browser agents can discover and call the same
// tools the site registers in-browser via WebMCP:
//   { "method": "list_tools" }
//   { "method": "call_tool", "params": { "name": "...", "arguments": {} } }
// No personal data, no writes — read-only site facts.
// ============================================================================

const CARD_URL = "https://www.alleppeyhouseboat.online/.well-known/mcp/server-card.json";

export async function GET() {
  return NextResponse.json({
    server: "Kalappura Houseboats agent endpoint",
    serverCard: CARD_URL,
    methods: ["list_tools", "call_tool"],
  });
}

export async function POST(request: NextRequest) {
  const ip = getClientIP(request);
  const { limited } = rateLimit(`mcp:${ip}`, 30, 5 * 60 * 1000);
  if (limited) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  let body: { method?: string; params?: { name?: string; arguments?: Record<string, unknown> } };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const method = (body.method || "").toLowerCase();

  if (method === "list_tools" || method === "tools/list") {
    return NextResponse.json({
      tools: MCP_TOOLS.map((t) => ({
        name: t.name,
        description: t.description,
        inputSchema: t.inputSchema,
      })),
    });
  }

  if (method === "call_tool" || method === "tools/call") {
    const name = body.params?.name;
    const tool = MCP_TOOLS.find((t) => t.name === name);
    if (!tool) {
      return NextResponse.json({ error: "unknown_tool", available: MCP_TOOLS.map((t) => t.name) }, { status: 404 });
    }
    const args = body.params?.arguments || {};
    const result = tool.execute(args);
    return NextResponse.json({ name: tool.name, content: result });
  }

  return NextResponse.json(
    { error: "unknown_method", supported: ["list_tools", "call_tool"] },
    { status: 400 }
  );
}
