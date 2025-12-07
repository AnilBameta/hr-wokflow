import { Handle, Position } from "reactflow";

export default function EndNode() {
  return (
    <div style={{
      padding: "10px 20px",
      background: "#FEE2E2",
      border: "2px solid #EF4444",
      borderRadius: 30,
      fontWeight: "bold"
    }}>
      🔴 End
      <Handle type="target" position={Position.Top} />
    </div>
  );
}
