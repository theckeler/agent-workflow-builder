# Agent Workflow Builder

A React-based visual workflow builder for defining LLM agent phone call sequences. Nodes represent questions the agent will ask, with edges showing the conversation flow.

## Tech Stack

- React 19 + TypeScript
- React Flow (node-based workflow library)
- Tailwind CSS
- Lucide React (icons)
- Vite

## Features

- Visual node editor with drag-and-drop repositioning
- Sequential question flow with automatic edge connections
- Manual connection drawing between any nodes
- Pre-configured question pool for insurance verification workflows
- Responsive controls and canvas navigation

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Project Structure

```
src/
├── App.tsx              # Main workflow component
├── QuestionNode.tsx     # Custom node UI
├── questions.ts         # Question data definitions
└── App.css             # React Flow style overrides
```

## Implementation Notes

**React Flow:** Handles node dragging, panning, zoom, and connection drawing out of the box.

**Tailwind CSS:** Utility-first styling for rapid UI development.

**Static Questions:** 8 pre-defined insurance verification questions. Nodes cycle through them as you add more.

**Vertical Flow:** Top-to-bottom layout for sequential workflows.

## Usage

Click "Add Node" to append a new question to the end of the sequence. Nodes are automatically connected. You can also manually draw connections by dragging from the bottom handle of one node to the top handle of another.
