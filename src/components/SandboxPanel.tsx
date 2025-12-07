/* eslint-disable @typescript-eslint/no-explicit-any */
// src/components/SandboxPanel.tsx
import React, { useState } from 'react';
import type { Node, Edge } from 'reactflow';

export default function SandboxPanel({ nodes, edges }: { nodes: Node[]; edges: Edge[] }) {
  const [log, setLog] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<string[] | null>(null);

  const validate = () => {
    const startCount = nodes.filter((n) => n.type === 'start').length;
    const endCount = nodes.filter((n) => n.type === 'end').length;
    const errs: string[] = [];
    if (startCount === 0) errs.push('No start node');
    if (startCount > 1) errs.push('Multiple start nodes');
    if (endCount === 0) errs.push('No end node');
    return errs;
  };

  const run = async () => {
    const errs = validate();
    setErrors(errs.length ? errs : null);
    if (errs.length) return;
    setLoading(true);
    setLog([]);
    try {
      const res = await fetch('/simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });
      const json = await res.json();
      setLog(json.steps || []);
    } catch (err) {
      setLog([{ nodeId: 'error', status: 'error', message: (err as any).message }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ width: 360, borderLeft: '1px solid #eee', padding: 12 }}>
      <h4>Sandbox</h4>
      <button onClick={run} disabled={loading}>{loading ? 'Running...' : 'Run Simulation'}</button>
      {errors && (
        <div style={{ marginTop: 8, color: 'red' }}>
          <strong>Validation Errors</strong>
          <ul>{errors.map((e) => <li key={e}>{e}</li>)}</ul>
        </div>
      )}
      <div style={{ marginTop: 12 }}>
        <strong>Execution Log</strong>
        <div style={{ maxHeight: 300, overflow: 'auto', marginTop: 8 }}>
          {log.map((l: any, i: number) => (
            <div key={i} style={{ padding: 8, background: '#fff', marginBottom: 8, borderRadius: 6 }}>
              <div style={{ fontWeight: 600 }}>{l.title}</div>
              <div style={{ fontSize: 13 }}>{l.message}</div>
              <div style={{ fontSize: 13 }}>{l.description}</div>
              <div style={{ fontSize: 12, color: l.status === 'ok' ? 'green' : l.status === 'skipped' ? 'orange' : 'red' }}>{l.status}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
