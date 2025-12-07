/* eslint-disable @typescript-eslint/no-explicit-any */
// src/components/NodeFormPanel.tsx
import { useEffect, useState } from "react";
import type { Node } from "reactflow";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function NodeFormPanel({
  node,
  onChange,
}: {
  node: Node | null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onChange: (id: string, data: any) => void;
}) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [form, setForm] = useState<any>(null);

  
  const [jsonError, setJsonError] = useState<any>(null);

  const [automatedTaskJsonError, setAutomatedTaskJsonError] = useState<any>(null);

  const metadata = form?.metadata ?? {};

  const [metadataText, setMetadataText] = useState(
    JSON.stringify(metadata, null, 2)
  );

   const [automatedTaskDataText, setAutomatedTaskDataText] = useState(
    JSON.stringify(metadata, null, 2)
  );

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setForm(node ? { ...node.data } : null);
  }, [node]);

  if (!node || !form) return null;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const update = (patch: any) => {
    const next = { ...form, ...patch };
    setForm(next);
    onChange(node.id, next);
  };

  return (
    <div
      style={{
        background: "#fff",
        padding: 12,
        borderRadius: 8,
        boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
      }}
    >
      <h4 style={{ marginTop: 0 }}>
        {node.type?.toUpperCase() || "NODE"} configuration
      </h4>

      <label style={{ display: "block", marginBottom: 8 }}>
        Title
        <input
          value={form.title || ""}
          onChange={(e) => update({ title: e.target.value })}
          style={{ width: "100%" }}
        />
      </label>

      {node.type === "task" && (
        <>
          <label>
            Description
            <textarea
              value={form.description || ""}
              onChange={(e) => update({ description: e.target.value })}
              style={{ width: "100%" }}
            />
          </label>
          <label>
            Assignee
            <input
              value={form.assignee || ""}
              onChange={(e) => update({ assignee: e.target.value })}
            />
          </label>
          <label>
            Due date
            <input
              type="date"
              value={form.dueDate || ""}
              onChange={(e) => update({ dueDate: e.target.value })}
            />
          </label>
        </>
      )}

      {node.type === "approval" && (
        <>
          <label>
            Approver Role
            <input
              value={form.approverRole || ""}
              onChange={(e) => update({ approverRole: e.target.value })}
            />
          </label>
          <label>
            Auto-approve threshold
            <input
              type="number"
              value={form.autoApproveThreshold ?? ""}
              onChange={(e) =>
                update({ autoApproveThreshold: Number(e.target.value) })
              }
            />
          </label>
        </>
      )}

      {node.type === "automated" && (
        <>
          <label>
            Action ID
            <input
              value={form.actionId || ""}
              onChange={(e) => update({ actionId: e.target.value })}
            />
          </label>
          <label>
            Params (JSON)
            <textarea
               value={automatedTaskDataText}
              onChange={(e) => {
                const val = e.target.value;
                setAutomatedTaskDataText(val);
                try {
                  const parsed = JSON.parse(val);
                  update({ metadata: parsed });
                  setAutomatedTaskJsonError(null);
                } catch (err) {
                  console.warn(err);
                  setAutomatedTaskJsonError("Invalid JSON");
                }
              }}
            />
            {automatedTaskJsonError && <p style={{ color: 'red' }}>{automatedTaskJsonError}</p>}
          </label>
        </>
      )}

      {node.type === "start" && (
        <>
          <label>
            Metadata (as JSON)
            <textarea
              value={metadataText}
              onChange={(e) => {
                const val = e.target.value;
                setMetadataText(val);
                try {
                  const parsed = JSON.parse(val);
                  update({ metadata: parsed });
                  setJsonError(null);
                } catch (err) {
                  console.warn(err);
                  setJsonError("Invalid JSON");
                }
              }}
            />
            {jsonError && <p style={{ color: 'red' }}>{jsonError}</p>}
          </label>
        </>
      )}

      {node.type === "end" && (
        <>
          <label>
            End message
            <input
              value={form.endMessage || ""}
              onChange={(e) => update({ endMessage: e.target.value })}
            />
          </label>
          <label>
            <input
              type="checkbox"
              checked={!!form.summary}
              onChange={(e) => update({ summary: e.target.checked })}
            />{" "}
            Include summary
          </label>
        </>
      )}
    </div>
  );
}
