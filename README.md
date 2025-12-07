# HR Workflow Designer - POC

This is a Vite + React + TypeScript prototype demonstrating an HR Workflow Designer using React Flow and MSW.

## Features implemented
- React Flow canvas with custom node types:
  - Start, Task, Approval, Automated, End
- Drag nodes from sidebar onto canvas
- Connect nodes with edges
- Select a node to edit via NodeFormPanel (dynamic based on node type)
- MSW mock API:
  - GET /automations returns available automated actions
  - POST /simulate accepts workflow JSON and returns step-by-step result
- Sandbox panel to serialize workflow, validate basic constraints and call `/simulate`

## Architecture notes
- `src/components` holds UI pieces (Canvas, Sidebar, NodeFormPanel, Sandbox)
- `src/components/nodes` holds node renderers
- `src/mocks` contains MSW handlers
- `src/hooks/useWorkflow.ts` shows a small reusable hook for node/edge state (adapt as needed)
- Node configuration is held in `node.data` (React Flow standard) so serializing the graph includes all node configs

## How to run
```bash
npm install
npm run dev
# open http://localhost:5173
