import { MarkerType } from "reactflow";
import { NODE_COLORS } from "../constants/colors.js";

let idCounter = 1;
const nextId = () => `node_${idCounter++}`;

const isPrimitive = (val) =>
  val === null || ["string", "number", "boolean"].includes(typeof val);

export function buildTree(json) {
  idCounter = 1;
  const nodes = [];
  const edges = [];

  function traverse(value, path = "$", depth = 0, parentId = null, label = "root") {
    const id = nextId();
    const type = isPrimitive(value)
      ? "primitive"
      : Array.isArray(value)
      ? "array"
      : "object";

    const displayLabel = isPrimitive(value)
      ? `${label}: ${String(value)}`
      : Array.isArray(value)
      ? `${label} [${value.length}]`
      : `${label} {}`;

    const node = {
      id,
      type: "jsonNode",
      data: { label: displayLabel, type, path, isHighlighted: false },
      position: { x: depth * 250, y: nodes.length * 90 },
    };

    nodes.push(node);

    if (parentId) {
      const color = NODE_COLORS[type];
      edges.push({
        id: `e_${parentId}_${id}`,
        source: parentId,
        target: id,
        type: "smoothstep",
        markerEnd: { type: MarkerType.ArrowClosed, color },
        style: { stroke: color, strokeWidth: 2 },
      });
    }

    if (!isPrimitive(value)) {
      const entries = Array.isArray(value)
        ? value.entries()
        : Object.entries(value);
      for (const [k, v] of entries) {
        const key = Array.isArray(value) ? k : k;
        traverse(v, `${path}.${key}`, depth + 1, id, key);
      }
    }
  }

  traverse(json);
  return { nodes, edges };
}
