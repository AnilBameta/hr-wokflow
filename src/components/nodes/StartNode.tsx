import { Handle, Position } from "reactflow";

export default function StartNode() {
  return (
    <div style={{
      padding: "10px 20px",
      background: "#D1FADF",
      border: "2px solid #12B76A",
      borderRadius: 30,
      fontWeight: "bold"
    }}>
      🟢 Start
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}
