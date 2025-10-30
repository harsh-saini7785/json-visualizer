import "./JsonEditor.css";

export default function JsonEditor({ jsonText, setJsonText, error }) {
  return (
    <div className="editor-pane">
      <h3>JSON Input</h3>
      <textarea
        value={jsonText}
        onChange={(e) => setJsonText(e.target.value)}
      />
      {error && <p className="error">{error}</p>}
    </div>
  );
}
