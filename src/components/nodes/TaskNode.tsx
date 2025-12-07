import { Handle, Position } from "reactflow";
import type { TaskNodeData } from "../../types/workflow";

export default function TaskNode({ data }: { data: TaskNodeData }) {
  return (
    <div style={{
      padding: 15,
      background: "#F3F4F6",
      border: "2px solid #9CA3AF",
      borderRadius: 10
    }}>
      <div>📌 <strong>{data.label || "Task"}</strong></div>
      <div>{data.description || "Description here"}</div>

      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}
