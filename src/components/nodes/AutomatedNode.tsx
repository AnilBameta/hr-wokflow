import { Handle, Position } from "reactflow";
import type { AutomatedNodeData } from "../../types/workflow";

export default function AutomatedNode({ data }: { data: AutomatedNodeData }) {
  return (
    <div style={{
      padding: 15,
      background: "#DBEAFE",
      border: "2px solid #3B82F6",
      borderRadius: 10
    }}>
      <div>🤖 <strong>Automated Task</strong></div>
      <div>Action: {data.action || "Send Email"}</div>

      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}
