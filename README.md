# HR Workflow Designer

The HR Workflow Designer is a visual, node-based prototype built with React and `@xyflow/react` (React Flow) that allows HR Admins to create, edit, and simulate internal workflows such as onboarding, document verification, and approvals.

## 🚀 User Guide: How to Use the Designer

### Getting Started
1. **Install dependencies:** Run `npm install`
2. **Start the server:** Run `npm run dev`
3. **Access the app:** Open your browser to `http://localhost:5173`.

### Building a Workflow
1. **Add Nodes:** Click on any node type in the left sidebar to add it to your canvas, or drag and drop it!
2. **Connect Nodes:** Hover over a node to reveal its connection handles (small gray dots). Click and drag from a right-side handle (source) to the left-side handle (target) of another node to connect them.
3. **Edit Nodes:** Click on any node on the canvas. An edit panel will appear on the right side. You can use this panel to configure details specific to the node type (like assignees, automated actions, or descriptions).
4. **Time Travel:** Made a mistake? Use the `Undo` and `Redo` buttons in the bottom-left corner of the canvas to step backward or forward through your changes.

### Simulating a Workflow
Once you have connected your nodes (starting with a **Start** node), you can test your workflow logic:
1. Open the **Sandbox / Test** panel at the bottom of the screen.
2. Click **Simulate**.
3. The mock server will parse your graph, look for errors (like infinite loops or dead ends), and generate an execution log to prove your workflow is functionally sound!

---

## 🛠 For the Engineering Team

### Folder Structure
The codebase follows a scalable, feature-based architecture pattern:
```text
src/
├── app/                  # Application bootstrap (App.tsx, main.tsx)
├── features/
│   ├── workflow/         # Core workflow builder UI (Canvas, Sidebar)
│   ├── nodes/            # Custom node definitions & the dynamic Edit Panel
│   ├── simulator/        # Sandbox testing panel
│   └── api/              # MSW Mock API configuration & handlers
├── store/                # Global state management via Zustand
├── types/                # Strict TypeScript interfaces
└── index.css             # Vanilla CSS design system
```

### State Management
We use **Zustand** (`src/store/useWorkflowStore.ts`) to manage the entire state of the workflow globally. This eliminates prop-drilling and solves complex synchronization issues. The store handles:
- Live tracking of `nodes` and `edges`
- Built-in functions for React Flow (`onNodesChange`, `onConnect`, etc.)
- A robust, stack-based `Undo/Redo` history tracking feature

### Mock Endpoints (MSW)
The backend is completely mocked using Mock Service Worker (MSW), enabling full offline development. 

1. `GET /automations`
   - **Purpose:** Fetches predefined automated actions.
   - **Usage:** Used by the `NodeFormPanel` to dynamically populate the dropdown options for the Automated Step node.

2. `POST /simulate`
   - **Purpose:** Receives the serialized `nodes` and `edges` from the Zustand store.
   - **Usage:** Performs a programmatic traversal of the graph. It validates structural integrity (ensuring a Start node exists, checking for disconnected graphs, and detecting cyclic loops) and returns a human-readable execution log to the frontend Sandbox panel.
