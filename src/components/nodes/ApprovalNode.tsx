import { Handle, Position } from "reactflow";
import type { ApprovalNodeData } from "../../types/workflow";

export default function ApprovalNode({ data }: { data: ApprovalNodeData }) {
  return (
    <div style={{
      padding: 15,
      background: "#FEF3C7",
      border: "2px solid #F59E0B",
      borderRadius: 10
    }}>
      <div>📝 <strong>Approval Step</strong></div>
      <div>Approver: {data.approver || "Manager"}</div>

      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}
