import type { Node } from '@xyflow/react';

export type StartNodeData = { title?: string; description?: string };
export type TaskNodeData = { title?: string; description?: string; assignee?: string; dueDate?: string };
export type ApprovalNodeData = { title?: string; approverRole?: string; autoApproveThreshold?: string };
export type AutomatedStepNodeData = { title?: string; actionId?: string };
export type EndNodeData = { title?: string; endMessage?: string };

export type WorkflowNode = Node;
