import { create } from 'zustand';
import {
  type Node,
  type Edge,
  type Connection,
  type OnNodesChange,
  type OnEdgesChange,
  type OnConnect,
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
} from '@xyflow/react';
import { v4 as uuidv4 } from 'uuid';

export type WorkflowState = {
  nodes: Node[];
  edges: Edge[];
  selectedNodeId: string | null;
  
  past: { nodes: Node[]; edges: Edge[] }[];
  future: { nodes: Node[]; edges: Edge[] }[];
  
  onNodesChange: OnNodesChange<Node>;
  onEdgesChange: OnEdgesChange;
  onConnect: OnConnect;
  
  setSelectedNodeId: (id: string | null) => void;
  addNode: (type: string, position?: { x: number; y: number }) => void;
  updateNodeData: (id: string, data: Record<string, unknown>) => void;
  getNodes: () => Node[];
  getEdges: () => Edge[];
  
  saveHistory: () => void;
  undo: () => void;
  redo: () => void;
};

export const useWorkflowStore = create<WorkflowState>((set, get) => ({
  nodes: [],
  edges: [],
  selectedNodeId: null,
  
  past: [],
  future: [],

  saveHistory: () => {
    const { nodes, edges, past } = get();
    set({
      past: [...past, { nodes, edges }],
      future: [],
    });
  },

  undo: () => {
    const { nodes, edges, past, future } = get();
    if (past.length === 0) return;
    
    const previous = past[past.length - 1];
    const newPast = past.slice(0, past.length - 1);
    
    set({
      past: newPast,
      future: [{ nodes, edges }, ...future],
      nodes: previous.nodes,
      edges: previous.edges,
    });
  },

  redo: () => {
    const { nodes, edges, past, future } = get();
    if (future.length === 0) return;
    
    const next = future[0];
    const newFuture = future.slice(1);
    
    set({
      past: [...past, { nodes, edges }],
      future: newFuture,
      nodes: next.nodes,
      edges: next.edges,
    });
  },

  onNodesChange: (changes) => {
    const shouldSave = changes.some(c => 
      c.type === 'remove' || 
      c.type === 'add' || 
      (c.type === 'position' && c.dragging === false)
    );
    
    if (shouldSave) get().saveHistory();
    
    set({
      nodes: applyNodeChanges(changes, get().nodes),
    });
  },

  onEdgesChange: (changes) => {
    const shouldSave = changes.some(c => c.type === 'remove' || c.type === 'add');
    if (shouldSave) get().saveHistory();
    
    set({
      edges: applyEdgeChanges(changes, get().edges),
    });
  },

  onConnect: (connection: Connection) => {
    get().saveHistory();
    set({
      edges: addEdge(connection, get().edges),
    });
  },

  setSelectedNodeId: (id) => {
    set({ selectedNodeId: id });
  },

  addNode: (type, position = { x: Math.random() * 100 + 100, y: Math.random() * 100 + 100 }) => {
    const nodes = get().nodes;
    if (type === 'startNode' && nodes.some((n) => n.type === 'startNode')) {
      alert('Only one Start Node is allowed.');
      return;
    }

    get().saveHistory();

    const newNode: Node = {
      id: uuidv4(),
      type,
      position,
      data: { title: 'New ' + type.replace('Node', '') },
    };

    set({ nodes: [...nodes, newNode] });
  },

  updateNodeData: (id, data) => {
    get().saveHistory();
    set({
      nodes: get().nodes.map((node) => {
        if (node.id === id) {
          return {
            ...node,
            data: { ...node.data, ...data },
          };
        }
        return node;
      }),
    });
  },

  getNodes: () => get().nodes,
  getEdges: () => get().edges,
}));
