"use client";

import { useEffect } from "react";
import { MCP_TOOLS } from "@/lib/mcp-tools";

// ============================================================================
// WEBMCP REGISTRATION (in-browser agents)
// Registers this site's read-only tools with navigator.modelContext when a
// WebMCP-capable browser agent is present, so in-browser models can answer
// questions about Kalappura Houseboats from verified site data instead of
// guessing. Silently no-ops on browsers without modelContext.
// ============================================================================

type WebMcpToolRegistration = {
  name: string;
  description: string;
  inputSchema?: Record<string, unknown>;
  execute: (args: Record<string, unknown>) => unknown;
};

declare global {
  interface Navigator {
    modelContext?: {
      registerTool?: (tool: WebMcpToolRegistration) => void;
    };
  }
}

const REGISTERED_FLAG = "__kalappuraWebMcpRegistered";

export default function WebMcpTools() {
  useEffect(() => {
    const modelContext = typeof navigator !== "undefined" ? navigator.modelContext : undefined;
    if (!modelContext?.registerTool) return;
    const w = window as unknown as Record<string, unknown>;
    if (w[REGISTERED_FLAG]) return; // avoid duplicate registration across route transitions
    w[REGISTERED_FLAG] = true;

    for (const tool of MCP_TOOLS) {
      try {
        modelContext.registerTool({
          name: tool.name,
          description: tool.description,
          inputSchema: tool.inputSchema,
          execute: tool.execute,
        });
      } catch {
        // Registration failures must never break page rendering.
      }
    }
  }, []);

  return null;
}
