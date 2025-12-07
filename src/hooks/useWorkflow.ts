/* eslint-disable @typescript-eslint/no-explicit-any */
// src/hooks/useWorkflow.ts
import { useCallback, useState } from 'react';
import type { Node, Edge } from 'reactflow';
import { v4 as uuidv4 } from 'uuid';

export function useWorkflow() {
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);

  const addNode = useCallback((type: string, position = { x: 100, y: 100 }) => {
    const id = uuidv4();
    const newNode: Node = {
      id,
      type,
      position,
      data: { title: `${type[0].toUpperCase()}${type.slice(1)} Node` },
    } as any;
    setNodes((n) => [...n, newNode]);
    return id;
  }, []);

  const updateNode = useCallback((id: string, updater: Partial<Node['data']>) => {
    setNodes((n) => n.map((node) => (node.id === id ? { ...node, data: { ...node.data, ...updater } } : node)));
  }, []);

  const setAllNodes = useCallback((next: Node[]) => setNodes(next), []);
  const setAllEdges = useCallback((next: Edge[]) => setEdges(next), []);

  const serialize = useCallback(() => ({ nodes, edges }), [nodes, edges]);

  return {
    nodes,
    edges,
    setNodes: setAllNodes,
    setEdges: setAllEdges,
    addNode,
    updateNode,
    serialize,
  };
}
