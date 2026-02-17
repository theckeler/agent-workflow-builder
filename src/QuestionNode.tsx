import { Handle, Position, type NodeProps } from "@xyflow/react";
import { MessageCircleQuestion } from "lucide-react";
import "./QuestionNode.css";
import type { Question } from "./questions";

interface QuestionNodeData {
  question: Question;
  [key: string]: unknown;
}

export function QuestionNode({ data }: NodeProps) {
  const d = data as QuestionNodeData;

  return (
    <div className="bg-white border border-gray-200 rounded-xl w-60 shadow-sm">
      <Handle type="target" position={Position.Top} className="node-handle" />

      <div className="flex items-center gap-2 border-b p-3">
        <MessageCircleQuestion size={16} className="text-gray-700 shrink-0" />
        <span className="text-sm font-semibold text-gray-900 ">Question</span>
      </div>

      <p className="text-xs text-gray-500 leading-relaxed p-3">
        {d.question.text}
      </p>

      <Handle
        type="source"
        position={Position.Bottom}
        className="node-handle"
      />
    </div>
  );
}
