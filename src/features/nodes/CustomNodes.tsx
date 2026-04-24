import { Handle, Position, type NodeProps } from '@xyflow/react';
import { PlayCircle, CheckSquare, ShieldCheck, Zap, StopCircle } from 'lucide-react';

const handleStyle = { width: 10, height: 10, zIndex: 10, background: '#555' };

export function StartNode({ data, selected }: NodeProps) {
  return (
    <div className={`custom-node node-type-start ${selected ? 'selected' : ''}`}>
      <div className="node-header">
        <PlayCircle size={16} color="#10b981" />
        <span>{(data.title as string) || 'Start'}</span>
      </div>
      <Handle type="source" position={Position.Right} id="right" style={handleStyle} />
    </div>
  );
}

export function TaskNode({ data, selected }: NodeProps) {
  return (
    <div className={`custom-node node-type-task ${selected ? 'selected' : ''}`}>
      <Handle type="target" position={Position.Left} id="left" style={handleStyle} />
      <div className="node-header">
        <CheckSquare size={16} color="#3b82f6" />
        <span>{(data.title as string) || 'Task'}</span>
      </div>
      {Boolean(data.assignee) && <div className="node-body">Assignee: {String(data.assignee)}</div>}
      <Handle type="source" position={Position.Right} id="right" style={handleStyle} />
    </div>
  );
}

export function ApprovalNode({ data, selected }: NodeProps) {
  return (
    <div className={`custom-node node-type-approval ${selected ? 'selected' : ''}`}>
      <Handle type="target" position={Position.Left} id="left" style={handleStyle} />
      <div className="node-header">
        <ShieldCheck size={16} color="#f59e0b" />
        <span>{(data.title as string) || 'Approval'}</span>
      </div>
      {Boolean(data.approverRole) && <div className="node-body">Role: {String(data.approverRole)}</div>}
      <Handle type="source" position={Position.Right} id="right" style={handleStyle} />
    </div>
  );
}

export function AutomatedStepNode({ data, selected }: NodeProps) {
  return (
    <div className={`custom-node node-type-automated ${selected ? 'selected' : ''}`}>
      <Handle type="target" position={Position.Left} id="left" style={handleStyle} />
      <div className="node-header">
        <Zap size={16} color="#8b5cf6" />
        <span>{(data.title as string) || 'Automated'}</span>
      </div>
      {Boolean(data.actionId) && <div className="node-body">Action: {String(data.actionId)}</div>}
      <Handle type="source" position={Position.Right} id="right" style={handleStyle} />
    </div>
  );
}

export function EndNode({ data, selected }: NodeProps) {
  return (
    <div className={`custom-node node-type-end ${selected ? 'selected' : ''}`}>
      <Handle type="target" position={Position.Left} id="left" style={handleStyle} />
      <div className="node-header">
        <StopCircle size={16} color="#ef4444" />
        <span>{(data.title as string) || 'End'}</span>
      </div>
    </div>
  );
}

export const nodeTypes = {
  startNode: StartNode,
  taskNode: TaskNode,
  approvalNode: ApprovalNode,
  automatedStepNode: AutomatedStepNode,
  endNode: EndNode,
};
