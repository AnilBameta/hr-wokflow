export type BaseNodeData = {
  label?: string;
};

export type AutomatedNodeData = BaseNodeData & {
  action?: string;
};

export type TaskNodeData = BaseNodeData & {
  description?: string;
  assignee?: string;
  dueDate?: string;
};

export type ApprovalNodeData = BaseNodeData & {
  approverRole?: string;
  threshold?: number;
  approver?: string;
};

export type WorkflowNodeData =
  | AutomatedNodeData
  | TaskNodeData
  | ApprovalNodeData
  | BaseNodeData;

