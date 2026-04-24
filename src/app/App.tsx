import { ReactFlowProvider } from '@xyflow/react';
import WorkflowCanvas from '../features/workflow/WorkflowCanvas';
import Sidebar from '../features/workflow/Sidebar';
import NodeFormPanel from '../features/nodes/NodeFormPanel';
import SandboxPanel from '../features/simulator/SandboxPanel';
import { useWorkflowStore } from '../store/useWorkflowStore';
import '@xyflow/react/dist/style.css';

export default function App() {
  const selectedNodeId = useWorkflowStore((state) => state.selectedNodeId);

  return (
    <ReactFlowProvider>
      <div className="app-container">
        <Sidebar />
        <div className="canvas-area">
          <WorkflowCanvas />
          {selectedNodeId && <NodeFormPanel />}
          <SandboxPanel />
        </div>
      </div>
    </ReactFlowProvider>
  );
}
