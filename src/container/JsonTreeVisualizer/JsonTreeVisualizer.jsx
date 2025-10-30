import React from "react";
import { ReactFlowProvider } from "reactflow";
import "./JsonTreeVisualizer.css";
import JsonTreeContent from "../JsonTreeContent/JsonTreeContent";

export default function JsonTreeVisualizer() {
  return (
    <ReactFlowProvider>
      <JsonTreeContent />
    </ReactFlowProvider>
  );
}
