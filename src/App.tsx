import {
  Background,
  BackgroundVariant,
  type Connection,
  Controls,
  type Edge,
  MarkerType,
  ReactFlow,
  addEdge,
  useEdgesState,
  useNodesState,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { Plus } from "lucide-react";
import { useCallback, useState } from "react";
import "./App.css";
import { QuestionNode } from "./QuestionNode";
import { STATIC_QUESTIONS } from "./questions";

const nodeTypes = { question: QuestionNode };

const NODE_X = 400;
const NODE_GAP = 160;

const initialNodes = [
  {
    id: "1",
    type: "question",
    position: { x: NODE_X, y: 60 },
    data: { question: STATIC_QUESTIONS[0] },
  },
  {
    id: "2",
    type: "question",
    position: { x: NODE_X, y: 60 + NODE_GAP },
    data: { question: STATIC_QUESTIONS[1] },
  },
];

const initialEdges: Edge[] = [
  {
    id: "e1-2",
    source: "1",
    target: "2",
    markerEnd: { type: MarkerType.ArrowClosed, color: "#9333ea" },
    style: { stroke: "#9333ea", strokeWidth: 1.5 },
  },
];

export default function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [nodeCount, setNodeCount] = useState(initialNodes.length);

  const onConnect = useCallback(
    (connection: Connection) =>
      setEdges((eds) =>
        addEdge(
          {
            ...connection,
            markerEnd: { type: MarkerType.ArrowClosed, color: "#9333ea" },
            style: { stroke: "#9333ea", strokeWidth: 1.5 },
          },
          eds,
        ),
      ),
    [setEdges],
  );

  const addNode = useCallback(() => {
    const newCount = nodeCount + 1;
    const qIndex = (newCount - 1) % STATIC_QUESTIONS.length;
    const lastNode = nodes[nodes.length - 1];
    const newY = lastNode ? lastNode.position.y + NODE_GAP : 60;

    const newId = String(Date.now());
    const newNode = {
      id: newId,
      type: "question",
      position: { x: NODE_X, y: newY },
      data: { question: STATIC_QUESTIONS[qIndex] },
    };

    setNodes((nds) => [...nds, newNode]);

    if (lastNode) {
      setEdges((eds) => [
        ...eds,
        {
          id: `e${lastNode.id}-${newId}`,
          source: lastNode.id,
          target: newId,
          markerEnd: { type: MarkerType.ArrowClosed, color: "#9333ea" },
          style: { stroke: "#9333ea", strokeWidth: 1.5 },
        },
      ]);
    }

    setNodeCount(newCount);
  }, [nodeCount, nodes, setNodes, setEdges]);

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <header
        className="flex items-center justify-between px-5 h-13 bg-white border-b border-gray-200 shrink-0"
        style={{ height: "52px" }}
      >
        <span className="text-sm font-semibold text-gray-900">
          Workflow Builder
        </span>
        <button
          onClick={addNode}
          className="flex items-center gap-1.5 px-4 py-2 bg-[#A500DD] hover:bg-[#333333] text-white text-sm font-medium rounded-lg transition-colors cursor-pointer shadow-sm"
        >
          <Plus size={15} />
          Add Node
        </button>
      </header>

      {/* Canvas */}
      <div className="flex-1">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: 0.4 }}
        >
          <Background
            variant={BackgroundVariant.Dots}
            gap={20}
            size={1}
            color="#d1d5db"
          />
          <Controls />
        </ReactFlow>
      </div>
    </div>
  );
}
