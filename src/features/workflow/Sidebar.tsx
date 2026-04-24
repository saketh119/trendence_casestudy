import React from 'react';
import { PlayCircle, CheckSquare, ShieldCheck, Zap, StopCircle } from 'lucide-react';
import { useWorkflowStore } from '../../store/useWorkflowStore';

const sidebarNodeTypes = [
  { type: 'startNode', label: 'Start', icon: <PlayCircle size={18} color="#10b981" /> },
  { type: 'taskNode', label: 'Task', icon: <CheckSquare size={18} color="#3b82f6" /> },
  { type: 'approvalNode', label: 'Approval', icon: <ShieldCheck size={18} color="#f59e0b" /> },
  { type: 'automatedStepNode', label: 'Automated Step', icon: <Zap size={18} color="#8b5cf6" /> },
  { type: 'endNode', label: 'End', icon: <StopCircle size={18} color="#ef4444" /> },
];

export default function Sidebar() {
  const addNode = useWorkflowStore((state) => state.addNode);

  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>Nodes</h2>
      </div>
      <div className="sidebar-content">
        <div className="node-list">
          {sidebarNodeTypes.map((node) => (
            <div
              key={node.type}
              className="draggable-node"
              onDragStart={(event) => onDragStart(event, node.type)}
              onClick={() => addNode(node.type)}
              draggable
            >
              {node.icon}
              <span>{node.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
