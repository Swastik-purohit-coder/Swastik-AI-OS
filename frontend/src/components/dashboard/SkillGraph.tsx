"use client";

import ReactFlow, {
  Background,
  Controls,
  Node,
  Edge,
} from "reactflow";

import "reactflow/dist/style.css";

const nodes = [
  {
    id: "1",
    data: { label: "Computer Science" },
    position: { x: 500, y: 0 },
  },

  // Backend

  {
    id: "2",
    data: { label: "Backend Development" },
    position: { x: 200, y: 120 },
  },

  {
    id: "3",
    data: { label: "Node.js" },
    position: { x: 50, y: 250 },
  },

  {
    id: "4",
    data: { label: "Express.js" },
    position: { x: 250, y: 250 },
  },

  {
    id: "5",
    data: { label: "REST APIs" },
    position: { x: 150, y: 380 },
  },

  {
    id: "6",
    data: { label: "JWT Auth" },
    position: { x: 300, y: 380 },
  },

  // Database

  {
    id: "7",
    data: { label: "Databases" },
    position: { x: 700, y: 120 },
  },

  {
    id: "8",
    data: { label: "MongoDB" },
    position: { x: 600, y: 250 },
  },

  {
    id: "9",
    data: { label: "PostgreSQL" },
    position: { x: 750, y: 250 },
  },

  {
    id: "10",
    data: { label: "SQLite" },
    position: { x: 900, y: 250 },
  },

  // Frontend

  {
    id: "11",
    data: { label: "Frontend" },
    position: { x: 1050, y: 120 },
  },

  {
    id: "12",
    data: { label: "React" },
    position: { x: 950, y: 250 },
  },

  {
    id: "13",
    data: { label: "Next.js" },
    position: { x: 1100, y: 250 },
  },

  {
    id: "14",
    data: { label: "TypeScript" },
    position: { x: 1250, y: 250 },
  },

  // AI

  {
    id: "15",
    data: { label: "Artificial Intelligence" },
    position: { x: 450, y: 520 },
  },

  {
    id: "16",
    data: { label: "Gemini API" },
    position: { x: 350, y: 650 },
  },

  {
    id: "17",
    data: { label: "Prompt Engineering" },
    position: { x: 550, y: 650 },
  },

  // Tools

  {
    id: "18",
    data: { label: "Developer Tools" },
    position: { x: 900, y: 520 },
  },

  {
    id: "19",
    data: { label: "Git" },
    position: { x: 800, y: 650 },
  },

  {
    id: "20",
    data: { label: "GitHub" },
    position: { x: 950, y: 650 },
  },

  {
    id: "21",
    data: { label: "Docker" },
    position: { x: 1100, y: 650 },
  },

  {
    id: "22",
    data: { label: "AWS" },
    position: { x: 1250, y: 650 },
  },
];

const edges = [
  { id: "e1", source: "1", target: "2" },
  { id: "e2", source: "1", target: "7" },
  { id: "e3", source: "1", target: "11" },

  { id: "e4", source: "2", target: "3" },
  { id: "e5", source: "2", target: "4" },
  { id: "e6", source: "2", target: "5" },
  { id: "e7", source: "2", target: "6" },

  { id: "e8", source: "7", target: "8" },
  { id: "e9", source: "7", target: "9" },
  { id: "e10", source: "7", target: "10" },

  { id: "e11", source: "11", target: "12" },
  { id: "e12", source: "11", target: "13" },
  { id: "e13", source: "11", target: "14" },

  { id: "e14", source: "1", target: "15" },
  { id: "e15", source: "15", target: "16" },
  { id: "e16", source: "15", target: "17" },

  { id: "e17", source: "1", target: "18" },
  { id: "e18", source: "18", target: "19" },
  { id: "e19", source: "18", target: "20" },
  { id: "e20", source: "18", target: "21" },
  { id: "e21", source: "18", target: "22" },
];

export default function SkillGraph() {
  return (
    <div className="h-[850px] rounded-2xl overflow-hidden border border-zinc-800">
      <ReactFlow nodes={nodes} edges={edges} fitView>
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}