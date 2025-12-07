/* eslint-disable @typescript-eslint/no-explicit-any */
import { http, HttpResponse } from "msw";
import type { AutomationAction, SimulationResult } from "../types";

const automations: AutomationAction[] = [
  { id: "send_email", label: "Send Email", params: ["to", "subject"] },
  { id: "generate_doc", label: "Generate Document", params: ["template", "recipient"] },
  { id: "assign_asset", label: "Assign Asset", params: ["assetId", "userId"] },
];

function simulateWorkflow(body: any): SimulationResult {
  const nodes: any[] = body.nodes || [];
  const edges: any[] = body.edges || [];

  const nodeMap = new Map(nodes.map((n: any) => [n.id, n]));
  const adj = new Map<string, string[]>();
  edges.forEach((e: any) => {
    const from = e.source;
    if (!adj.has(from)) adj.set(from, []);
    adj.get(from)!.push(e.target);
  });

  // start nodes
  const startNodes = nodes.filter((n) => n.type === "start").map((n) => n.id);

  const visited = new Set<string>();
  const queue = [...startNodes];
  const steps: SimulationResult["steps"] = [];

  while (queue.length) {
    const id = queue.shift()!;
    if (visited.has(id)) continue;
    visited.add(id);
    const node = nodeMap.get(id);
    if (!node) continue;

    steps.push({
      nodeId: id,
      nodeType: node.type,
      status: "ok",
      message: `Executed ${node.type} (${node.data?.title ?? ""})`,
    });

    const neighbors = adj.get(id) || [];
    neighbors.forEach((n) => {
      if (!visited.has(n)) queue.push(n);
    });
  }

  // unreachable nodes
  nodes.forEach((n: any) => {
    if (!visited.has(n.id)) {
      steps.push({
        nodeId: n.id,
        nodeType: n.type,
        status: "skipped",
        message: "Node not reachable from start",
      });
    }
  });

  return { steps };
}

export const handlers = [
  http.get("/automations", () => {
    return HttpResponse.json(automations, { status: 200 });
  }),

  http.post("/simulate", async ({ request }) => {
    const body = await request.json();
    const result = simulateWorkflow(body);
    return HttpResponse.json(result, { status: 200 });
  }),
];
