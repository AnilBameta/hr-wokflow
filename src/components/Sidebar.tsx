// src/components/Sidebar.tsx
import React from 'react';

const nodeTypes = [
  { type: 'start', label: 'Start Node' },
  { type: 'task', label: 'Task Node' },
  { type: 'approval', label: 'Approval Node' },
  { type: 'automated', label: 'Automated Step' },
  { type: 'end', label: 'End Node' },
];

export default function Sidebar() {
  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside style={{ width: 200, padding: 12, borderRight: '1px solid #eee' }}>
      <h4>Nodes</h4>
      {nodeTypes.map((n) => (
        <div
          key={n.type}
          draggable
          onDragStart={(e) => onDragStart(e, n.type)}
          style={{
            padding: 8,
            marginBottom: 8,
            background: '#fff',
            borderRadius: 6,
            boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
            cursor: 'grab',
          }}
        >
          {n.label}
        </div>
      ))}
    </aside>
  );
}
