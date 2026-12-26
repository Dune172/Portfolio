"use client";

import { useEffect } from "react";
import { AGENT_TOOLS, type SitePage } from "@/lib/agent-tools";

/**
 * Offers the site's tools to an AI agent in the visitor's browser (WebMCP).
 * The API is a draft that has moved twice, so this registers wherever it finds
 * it: window.toolManager (current draft), document.modelContext (Chrome's
 * trial) or navigator.modelContext (the original). Elsewhere it does nothing.
 * https://webmachinelearning.github.io/webmcp
 */

interface ToolRegistry {
  registerTool(tool: object, options?: { signal: AbortSignal }): Promise<void> | void;
}

let pages: Promise<SitePage[]> | undefined;

/** Fetched once, and only when an agent uses a tool. */
function loadPages(): Promise<SitePage[]> {
  pages ??= fetch("/site-index.json")
    .then((r) => {
      if (!r.ok) throw new Error(`Could not load the site's pages (${r.status}).`);
      return r.json() as Promise<SitePage[]>;
    })
    .catch((error) => {
      pages = undefined; // let the next call try again
      throw error;
    });
  return pages;
}

async function register(registry: ToolRegistry, tool: object, signal: AbortSignal) {
  try {
    await registry.registerTool(tool, { signal });
  } catch {
    // Already registered through another of these entry points, or not allowed here.
  }
}

export function WebMcpTools() {
  useEffect(() => {
    const { toolManager } = window as { toolManager?: ToolRegistry };
    const contexts = new Set(
      [document, navigator].map((o) => (o as { modelContext?: ToolRegistry }).modelContext),
    );
    const controller = new AbortController();

    for (const { name, title, description, inputSchema, outputSchema, run } of AGENT_TOOLS) {
      const execute = async (input?: Record<string, unknown>) => run(await loadPages(), input ?? {});
      const about = { title, description, inputSchema, outputSchema };

      if (toolManager) {
        const annotations = { effectHint: "none", outputTrustHint: "trusted", audienceHint: "user" };
        void register(
          toolManager,
          { name, execute, naturalLanguageProperties: { ...about, annotations } },
          controller.signal,
        );
      }
      for (const context of contexts) {
        if (!context) continue;
        const annotations = { readOnlyHint: true };
        void register(context, { name, execute, ...about, annotations }, controller.signal);
      }
    }
    return () => controller.abort();
  }, []);

  return null;
}
