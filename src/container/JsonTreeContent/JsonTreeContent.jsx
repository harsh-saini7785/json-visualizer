import React, { useCallback, useEffect, useState } from "react";
import ReactFlow, {
  Background,
  Controls,
  useNodesState,
  useEdgesState,
  useReactFlow,
} from "reactflow";
import "reactflow/dist/style.css";
import "./JsonTreeContent.css";
import { buildTree } from "../../utils/buildTree";
import JsonEditor from "../../components/JsonEditor/JsonEditor";
import JsonToolbar from "../../components/JsonToolbar/JsonToolbar";
import JsonNode from "../../components/JsonNode/JsonNode";
import { useElementCapture } from "../../hooks/useElementCapture";

const nodeTypes = { jsonNode: JsonNode };

export default function JsonTreeContent() {
  const [jsonText, setJsonText] = useState(`{
  "user": { "name": "Alice", "age": 30, "address": { "city": "Wonderland", "zip": "12345" } },
  "items": [ { "name": "item1", "price": 9.99 }, { "name": "item2", "price": 19.99 } ]
}`);
  const [error, setError] = useState(null);
  const { ref: treeRef, capture } = useElementCapture();
  const [searchText, setSearchText] = useState("");
  const [searchMsg, setSearchMsg] = useState("");

  const { fitView } = useReactFlow();
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  const generate = useCallback(() => {
    try {
      const parsed = JSON.parse(jsonText);
      const { nodes, edges } = buildTree(parsed);
      setNodes(nodes);
      setEdges(edges);
      setError(null);
      fitView({ duration: 500 });
    } catch (e) {
      setError(e.message);
      setNodes([]);
      setEdges([]);
    }
  }, [jsonText, fitView, setNodes, setEdges]);

  const handleCapture = async () => {
    console.log('callskdkn')
    const dataUrl = await capture();
    if (dataUrl) {
      const link = document.createElement("a");
      link.download = "json-tree.png";
      link.href = dataUrl;
      link.click();
    }
  };

  useEffect(() => generate(), []);

  const handleSearch = useCallback(() => {
    if (!searchText.trim()) return setSearchMsg("Please enter a JSON path.");

    let found = null;
    setNodes((prev) =>
      prev.map((node) => {
        const highlight = node.data.path === searchText.trim();
        if (highlight) found = node;
        return { ...node, data: { ...node.data, isHighlighted: highlight } };
      })
    );

    if (found) {
      fitView({ nodes: [found], padding: 0.8, duration: 800 });
      setSearchMsg("✅ Match found!");
    } else setSearchMsg("❌ No match found.");
  }, [searchText, fitView, setNodes]);

  return (
    <div className="json-visualizer-container">
      <JsonToolbar
        onGenerate={generate}
        onSearch={handleSearch}
        searchText={searchText}
        setSearchText={setSearchText}
        searchMsg={searchMsg}
        onCapture={handleCapture}
      />

      <div className="main">
        <JsonEditor jsonText={jsonText} setJsonText={setJsonText} error={error} />
        <div className="flow-pane" ref={treeRef}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            fitView
          >
            <Background color="#30363d" gap={20} />
            <Controls position="bottom-right" />
          </ReactFlow>
        </div>
      </div>
    </div>
  );
}
