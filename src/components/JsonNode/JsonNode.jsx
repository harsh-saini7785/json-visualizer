import { Handle, Position } from "reactflow";
import { NODE_COLORS } from "../../constants/colors";
import "./JsonNode.css";

export default function JsonNode({ data }) {
  const { label, type, isHighlighted } = data;
  const bg = isHighlighted ? NODE_COLORS.highlight : NODE_COLORS[type] || "#555";

  const style = {
    backgroundColor: bg,
    color: "#fff",
    borderRadius: 10,
    padding: "8px 12px",
    fontSize: 12,
    fontWeight: 600,
    boxShadow: isHighlighted
      ? "0 0 12px 2px rgba(255,152,0,0.8)"
      : "0 3px 8px rgba(0,0,0,0.4)",
    border: "1px solid rgba(255,255,255,0.15)",
    minWidth: 100,
    textAlign: "center",
    transition: "all 0.3s ease",
  };

  return (
    <div style={{ position: "relative" }}>
      <Handle type="target" position={Position.Top} style={{ background: "#777" }} />
      <div style={style}>{label}</div>
      <Handle type="source" position={Position.Bottom} style={{ background: "#777" }} />
    </div>
  );
}
