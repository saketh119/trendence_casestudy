import { useState } from 'react';
import { Play, ChevronUp, ChevronDown } from 'lucide-react';
import { useWorkflowStore } from '../../store/useWorkflowStore';

export default function SandboxPanel() {
  const getNodes = useWorkflowStore((state) => state.getNodes);
  const getEdges = useWorkflowStore((state) => state.getEdges);

  const [expanded, setExpanded] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);

  const handleSimulate = async () => {
    setIsRunning(true);
    setExpanded(true);
    setLogs(['Serializing workflow...']);
    
    const nodes = getNodes();
    const edges = getEdges();
    
    try {
      const response = await fetch('/simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges })
      });
      
      const result = await response.json();
      setLogs((prev) => [...prev, 'Simulation complete.', ...result.logs]);
    } catch (error) {
      setLogs((prev) => [...prev, 'Error during simulation.', String(error)]);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="sandbox-overlay">
      <div className="sandbox-collapsed">
        <h3 style={{ margin: 0, fontSize: '1rem' }}>Sandbox / Test</h3>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn-primary" onClick={handleSimulate} disabled={isRunning}>
            <Play size={16} /> Simulate
          </button>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer' }} onClick={() => setExpanded(!expanded)}>
            {expanded ? <ChevronDown /> : <ChevronUp />}
          </button>
        </div>
      </div>
      {expanded && (
        <div className="sandbox-expanded">
          <div className="logs-container">
            {logs.length === 0 ? (
              <div style={{ color: '#888' }}>No logs yet. Run simulation to see output.</div>
            ) : (
              logs.map((log, i) => {
                let colorClass = '';
                if (log.includes('[Error]')) colorClass = 'log-error';
                else if (log.includes('[Success]')) colorClass = 'log-success';
                else if (log.includes('[Warning]')) colorClass = 'log-warning';
                
                return <div key={i} className={`log-entry ${colorClass}`}>{log}</div>;
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
