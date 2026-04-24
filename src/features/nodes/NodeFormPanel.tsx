import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { useWorkflowStore } from '../../store/useWorkflowStore';

export default function NodeFormPanel() {
  const selectedNodeId = useWorkflowStore((state) => state.selectedNodeId);
  const setSelectedNodeId = useWorkflowStore((state) => state.setSelectedNodeId);
  const updateNodeData = useWorkflowStore((state) => state.updateNodeData);
  const nodes = useWorkflowStore((state) => state.nodes);

  const node = nodes.find((n) => n.id === selectedNodeId);
  
  const [automations, setAutomations] = useState<any[]>([]);

  useEffect(() => {
    if (node?.type === 'automatedStepNode') {
      fetch('/automations')
        .then((res) => res.json())
        .then((data) => setAutomations(data))
        .catch(console.error);
    }
  }, [node?.type]);

  if (!node) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    updateNodeData(node.id, { [name]: value });
  };

  return (
    <div className="node-form-panel">
      <div className="panel-header">
        <h3>Edit {node.type?.replace('Node', '')}</h3>
        <button className="close-btn" onClick={() => setSelectedNodeId(null)}><X size={18} /></button>
      </div>
      <div className="panel-body">
        <div className="form-group">
          <label>Title</label>
          <input 
            type="text" 
            name="title" 
            value={(node.data.title as string) || ''} 
            onChange={handleChange} 
          />
        </div>

        {node.type === 'startNode' && (
          <div className="form-group">
            <label>Description</label>
            <textarea 
              name="description" 
              value={(node.data.description as string) || ''} 
              onChange={handleChange} 
              rows={3}
            />
          </div>
        )}

        {node.type === 'taskNode' && (
          <>
            <div className="form-group">
              <label>Description</label>
              <textarea 
                name="description" 
                value={(node.data.description as string) || ''} 
                onChange={handleChange} 
                rows={3}
              />
            </div>
            <div className="form-group">
              <label>Assignee</label>
              <input 
                type="text" 
                name="assignee" 
                value={(node.data.assignee as string) || ''} 
                onChange={handleChange} 
              />
            </div>
            <div className="form-group">
              <label>Due Date</label>
              <input 
                type="date" 
                name="dueDate" 
                value={(node.data.dueDate as string) || ''} 
                onChange={handleChange} 
              />
            </div>
          </>
        )}

        {node.type === 'approvalNode' && (
          <>
            <div className="form-group">
              <label>Approver Role</label>
              <input 
                type="text" 
                name="approverRole" 
                value={(node.data.approverRole as string) || ''} 
                onChange={handleChange} 
                placeholder="e.g. Manager, HRBP"
              />
            </div>
            <div className="form-group">
              <label>Auto-approve threshold (number)</label>
              <input 
                type="number" 
                name="autoApproveThreshold" 
                value={(node.data.autoApproveThreshold as string) || ''} 
                onChange={handleChange} 
              />
            </div>
          </>
        )}

        {node.type === 'automatedStepNode' && (
          <>
            <div className="form-group">
              <label>Action</label>
              <select name="actionId" value={(node.data.actionId as string) || ''} onChange={handleChange}>
                <option value="">Select an action...</option>
                {automations.map(act => (
                  <option key={act.id} value={act.id}>{act.label}</option>
                ))}
              </select>
            </div>
          </>
        )}

        {node.type === 'endNode' && (
          <>
            <div className="form-group">
              <label>End Message</label>
              <input 
                type="text" 
                name="endMessage" 
                value={(node.data.endMessage as string) || ''} 
                onChange={handleChange} 
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
