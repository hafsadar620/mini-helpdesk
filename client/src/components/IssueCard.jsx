import { useMemo, useState } from "react";
import { updateIssue, deleteIssue } from "../api";

const STATUS_OPTIONS = ["Open", "In Progress", "Resolved"];
const PRIORITY_OPTIONS = ["Low", "Medium", "High"];

function priorityClass(priority) {
  if (priority === "High") return "pill pill-high";
  if (priority === "Medium") return "pill pill-medium";
  return "pill pill-low";
}

export default function IssueCard({ issue, onUpdated, onDeleted }) {
  const [status, setStatus] = useState(issue.status);
  const [priority, setPriority] = useState(issue.priority);

  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  const dirty = useMemo(() => status !== issue.status || priority !== issue.priority, [
    status,
    priority,
    issue.status,
    issue.priority,
  ]);

  async function handleSave() {
    setError("");
    setSaving(true);
    try {
      const updated = await updateIssue(issue.id, { status, priority });
      onUpdated(updated);
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    const ok = window.confirm(`Delete issue #${issue.id}: "${issue.title}"?`);
    if (!ok) return;

    setError("");
    setDeleting(true);
    try {
      await deleteIssue(issue.id);
      onDeleted(issue.id);
    } catch (e) {
      setError(e.message);
      setDeleting(false);
    }
  }

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <div className="title">
            #{issue.id} — {issue.title}
          </div>
          <div className="meta">
            <span className={priorityClass(issue.priority)}>{issue.priority}</span>
            <span className="pill pill-status">{issue.status}</span>
            <span className="reported">Reported by: {issue.reportedBy}</span>
          </div>
        </div>
      </div>

      <div className="desc">{issue.description}</div>

      <div className="controls">
        <label>
          Status:
          <select value={status} onChange={(e) => setStatus(e.target.value)} disabled={saving || deleting}>
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>

        <label>
          Priority:
          <select value={priority} onChange={(e) => setPriority(e.target.value)} disabled={saving || deleting}>
            {PRIORITY_OPTIONS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </label>

        <button onClick={handleSave} disabled={!dirty || saving || deleting} className="btn">
          {saving ? "Saving..." : "Save"}
        </button>

        <button onClick={handleDelete} disabled={saving || deleting} className="btn btn-danger">
          {deleting ? "Deleting..." : "Delete"}
        </button>
      </div>

      {error ? <div className="error">{error}</div> : null}
    </div>
  );
}