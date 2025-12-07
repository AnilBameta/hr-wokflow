// src/components/Canvas.tsx
import React, { useCallback, useState, useEffect } from 'react';
import ReactFlow, {
  Background,
  addEdge,
  type Connection,
  type Edge,
  MiniMap,
  type Node,
  type NodeTypes,
  type ReactFlowInstance,
  useNodesState,
  useEdgesState,
} from 'reactflow';

import 'reactflow/dist/style.css';

import StartNode from './nodes/StartNode';
import TaskNode from './nodes/TaskNode';
import ApprovalNode from './nodes/ApprovalNode';
import AutomatedNode from './nodes/AutomatedNode';
import EndNode from './nodes/EndNode';
import NodeFormPanel from './NodeFormPanel';

const nodeTypes: NodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  automated: AutomatedNode,
  end: EndNode,
};

export default function Canvas({
  initialNodes = [],
  initialEdges = [],
  onGraphUpdate,
}: {
  initialNodes?: Node[];
  initialEdges?: Edge[];
  onGraphUpdate?: (nodes: Node[], edges: Edge[]) => void;
}) {
  const [reactFlowInstance, setReactFlowInstance] = useState<ReactFlowInstance | null>(null);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // ➤ Add connection
  const onConnect = useCallback(
    (connection: Connection) => setEdges((eds) => addEdge(connection, eds)),
    [setEdges]
  );

  // ➤ Drag from sidebar → drop on canvas
  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      if (!reactFlowInstance) return;

      const type = event.dataTransfer.getData('application/reactflow');
      if (!type) return;

      const bounds = event.currentTarget.getBoundingClientRect();
      const position = reactFlowInstance.project({
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      });

      const id = `node_${Math.random().toString(36).slice(2, 9)}`;

      const newNode: Node = {
        id,
        type,
        position,
        data: {
          title: `${type[0].toUpperCase() + type.slice(1)} Node`,
        },
      };

      setNodes((nds) => [...nds, newNode]);
    },
    [reactFlowInstance, setNodes]
  );

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onNodesDelete = useCallback(
    (deletedNodes: Node[]) => {
      const deleteIds = new Set(deletedNodes.map((n) => n.id));

      // Remove edges where source OR target is deleted
      setEdges((eds) => eds.filter((e) => !deleteIds.has(e.source) && !deleteIds.has(e.target)));

      // Remove selection panel
      setSelectedNode(null);
    },
    [setEdges]
  );

  //  DELETE EDGE
  const onEdgesDelete = useCallback(
    (deletedEdges: Edge[]) => {
      const delSet = new Set(deletedEdges.map((e) => e.id));
      setEdges((eds) => eds.filter((e) => !delSet.has(e.id)));
    },
    [setEdges]
  );

  // ➤ Select node → opens right panel
  const onSelectionChange = useCallback(({ nodes }: { nodes: Node[] }) => {
    setSelectedNode(nodes.length ? nodes[0] : null);
  }, []);

  // Send updated graph to App.tsx
  useEffect(() => {
    if (onGraphUpdate) {
      onGraphUpdate(nodes, edges);
    }
  }, [nodes, edges, onGraphUpdate]);

  return (
    <div style={{ flex: 1, position: 'relative' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onInit={setReactFlowInstance}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onNodesDelete={onNodesDelete}   // ⭐ ADDED
        onEdgesDelete={onEdgesDelete}   // ⭐ ADDED
        onSelectionChange={onSelectionChange}
        fitView
      >
        <Background gap={16} />
        <MiniMap />
      </ReactFlow>

      {/* RIGHT CONFIG PANEL */}
      <div style={{ position: 'absolute', right: 8, top: 8, width: 360 }}>
        <NodeFormPanel
          node={selectedNode}
          onChange={(id, data) =>
            setNodes((nds) => nds.map((n) => (n.id === id ? { ...n, data } : n)))
          }
        />
      </div>
    </div>
  );
}
