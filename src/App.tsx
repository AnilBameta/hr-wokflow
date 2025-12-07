/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Canvas from './components/Canvas';
import SandboxPanel from './components/SandboxPanel';
import './index.css';
import type { Edge, Node } from 'reactflow';

export default function App() {
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);

  return (
    <div style={{ display: 'flex', height: '100vh', width: '100vw' }}>
      <Sidebar />

      <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div style={{ flex: 1, display: 'flex' }}>
          <Canvas
            initialNodes={nodes}
            initialEdges={edges}
            onGraphUpdate={(updatedNodes, updatedEdges) => {
              setNodes(updatedNodes);
              setEdges(updatedEdges);
            }}
          />
        </div>
      </div>

      <SandboxPanel nodes={nodes} edges={edges} />
    </div>
  );
}
